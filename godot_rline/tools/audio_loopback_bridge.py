import argparse
import ctypes
import math
import socket
import time

import numpy as np
import soundcard as sc


def acquire_single_instance_lock(port: int):
    kernel32 = ctypes.windll.kernel32
    kernel32.CreateMutexW.restype = ctypes.c_void_p
    kernel32.GetLastError.restype = ctypes.c_ulong
    handle = kernel32.CreateMutexW(None, False, f"Local\\RlineAudioBridge_{port}")
    if not handle or kernel32.GetLastError() == 183:
        return None
    return handle


def main() -> int:
    parser = argparse.ArgumentParser(description="R!line Windows loopback audio meter bridge")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=49051)
    parser.add_argument("--samplerate", type=int, default=48000)
    args = parser.parse_args()

    lock_handle = acquire_single_instance_lock(args.port)
    if lock_handle is None:
        return 0

    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    speaker = sc.default_speaker()
    mic = sc.get_microphone(speaker.name, include_loopback=True)
    smoothed = 0.0
    with mic.recorder(samplerate=args.samplerate, channels=1) as recorder:
        while True:
            data = recorder.record(numframes=1024)
            if data is None or len(data) == 0:
                level = 0.0
            else:
                rms = float(math.sqrt(float(np.mean(np.square(data)))))
                level = max(0.0, min(1.0, rms * 18.0))
            smoothed = smoothed * 0.72 + level * 0.28
            sock.sendto(f"{smoothed:.5f}".encode("utf-8"), (args.host, args.port))
            time.sleep(0.02)


if __name__ == "__main__":
    raise SystemExit(main())

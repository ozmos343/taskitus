# kronos — schedule registry

single registry for all recurring time-gated elements. `kronos.py` runs every minute via `kronos.timer` and evaluates each row deterministically against the current minute (`epoch // 60`).

| element | interval_min | offset_min | paused | command |
| --- | --- | --- | --- | --- |
| `seneca` | `5` | `0` | `false` | `/usr/bin/python3 /home/markus/bin/seneca.py` |
| `diogenes` | `5` | `1` | `false` | `/usr/bin/python3 /home/markus/bin/diogenes.py` |

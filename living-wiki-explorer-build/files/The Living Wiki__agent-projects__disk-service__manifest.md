# manifest — agent-projects/disk-service

- **reads:** JSON payload (`--payload` or stdin), target files/directories allowed by `DEFAULT_PERMISSIONS`
- **writes:** target files allowed by `DEFAULT_PERMISSIONS`
- **provides:** unified permission-enforcing disk IO chokepoint (`hermes.py`, `~/bin/hermes`) supporting `read`, `write`, `append`, `list`
- **needs:** python 3
- **tests:** `~/bin/run-tests disk-service`

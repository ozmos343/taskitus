# kronos

scheduler. decides when. runs every minute.

## identity

- name: kronos, lowercase. spelling: k, not c. (the earlier queue item used the c spelling, "chronos"; the name is kronos with a k.)
- role: scheduler. a single time-based scheduler for the whole system.
- kronos is a deterministic script, not an llm.

## what kronos does

- runs every minute.
- monitors config files to decide when each recurring element runs.
- invokes workers when their time comes. workers just do their job when invoked; they do not own timing.

## the split

- kronos decides when.
- seneca (the watcher/router) decides what/where.
- markus/eitri do the work.
- this separation is the point: no component owns timing except kronos, and no worker needs to watch the clock.

## inputs

- config files. kronos monitors config files to decide when each recurring element runs.
- the exact config file locations and format are not specified in the available context; see open/unknown below.

## outputs

- invocations of workers/recurring elements at their scheduled times.
- kronos does not do the work itself. it triggers the worker, and the worker does its job.

## rules

- one scheduler for the whole system. do not add a second scheduler or per-component timers for recurring work; route timing through kronos.
- workers are invoked, not polled. a worker does not check whether it is time to run; kronos tells it.

## open / unknown

- the exact config files kronos monitors (paths, names, format) are not specified in the available context.
- the exact list of recurring elements kronos schedules (which workers, which intervals) is not specified here.
- how kronos invokes a worker (subprocess, queue item, signal, or another mechanism) is not specified here.
- the implementation language and file location of kronos are not specified in the available context. (a folder named `shared/kronos/` exists in drive; whether that is the live implementation, and whether it should move to `agent-projects/kronos/` per the test-folder placement rule, is an open question for markus — see the test-folder rule in the queue readme.)

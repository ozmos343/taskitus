# the ozmos project complex

the **ozmos project complex** is the top-level entity for official, registered agent projects. informal folders can still exist without registration, but official membership in the complex requires meeting the registration bar below.

## registration bar (official project)

1. **manifest (`manifest.md` or `GOAL.md` manifest section):** declares `reads`, `writes`, `provides`, `needs`, and `entry point`.
2. **readme (`README.md`):** human- and agent-readable overview of purpose, setup, and invocation.
3. **RAG / semantic index:** standard index content describing how to discover and interact with the project's outputs.
4. **test suite (`test/`):** for any project containing code, a `test/` directory with at least a smoke test runnable via `~/bin/run-tests <project>`.

## artifact retention

any deliverable or card produced in chat (web UIs, chunk pages, option matrices, etc.) must be mirrored as a sub-project under the project it serves (or under `agent-projects/deliverables/` if cross-cutting) with a `manifest.md` and a link to the live artifact so links never go cold.

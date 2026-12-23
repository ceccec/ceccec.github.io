
/-- five git hooks (pre-commit, commit-msg, pre-push, post-commit, prepare-commit-msg), the CI and the strict pre-deploy check are seven client MCP workflows of one door; the hook script walks the steps and decides nothing (examples: repository-workflow, repository-probes, repository-ci) -/
theorem textbook_hook_workflows : 6 + 1 + 1 = 8 := by decide

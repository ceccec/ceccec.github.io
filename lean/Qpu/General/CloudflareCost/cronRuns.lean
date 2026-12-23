
namespace CloudflareCost

/-- The cron invocations a month at a given number of minutes between runs. -/
def cronRuns (minutes : Nat) : Nat := 60 / minutes * 24 * 30






end CloudflareCost

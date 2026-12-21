export function getFollowUpInfo(application, now = new Date()) {
  const base = application.lastFollowUpAt || application.appliedAt;
  const dueAt = new Date(new Date(base).getTime() + application.followUpDays * 86400000);
  const active = !['Offer', 'Rejected'].includes(application.status);
  return { dueAt, isDue: active && dueAt <= now, daysRemaining: Math.ceil((dueAt - now) / 86400000) };
}

// Cadence values in days
export const CADENCE_DAYS = {
  weekly: 7,
  'bi-weekly': 14,
  monthly: 30,
  quarterly: 90,
};

export const formatDate = (dateString) => {
  if (!dateString) return 'Never';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatRelativeDate = (dateString) => {
  if (!dateString) return 'Never';
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  const diffTime = today - date;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) > 1 ? 's' : ''} ago`;
};

export const getDaysOverdue = (lastContactDate, cadence) => {
  if (!lastContactDate) return 999; // Never contacted = very overdue

  const lastContact = new Date(lastContactDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  lastContact.setHours(0, 0, 0, 0);

  const daysSinceContact = Math.floor((today - lastContact) / (1000 * 60 * 60 * 24));
  const cadenceDays = CADENCE_DAYS[cadence] || 30;

  return daysSinceContact - cadenceDays;
};

export const getDaysSinceContact = (lastContactDate) => {
  if (!lastContactDate) return 999;

  const lastContact = new Date(lastContactDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  lastContact.setHours(0, 0, 0, 0);

  return Math.floor((today - lastContact) / (1000 * 60 * 60 * 24));
};

export const getUpcomingDates = (contacts, daysAhead = 14) => {
  const today = new Date();
  const upcoming = [];

  contacts.forEach((contact) => {
    if (!contact.importantDates) return;

    contact.importantDates.forEach((importantDate) => {
      if (!importantDate.date) return;

      const date = new Date(importantDate.date);
      // Set to this year
      const thisYear = new Date(today.getFullYear(), date.getMonth(), date.getDate());
      // If already passed this year, check next year
      const nextYear = new Date(today.getFullYear() + 1, date.getMonth(), date.getDate());

      let upcomingDate = thisYear;
      if (thisYear < today) {
        // Check if thisYear is within the past day (still show today's dates)
        const diffDays = Math.floor((today - thisYear) / (1000 * 60 * 60 * 24));
        if (diffDays > 0) {
          upcomingDate = nextYear;
        }
      }

      const daysUntil = Math.floor((upcomingDate - today) / (1000 * 60 * 60 * 24));

      if (daysUntil >= 0 && daysUntil <= daysAhead) {
        upcoming.push({
          contactId: contact.id,
          contactName: contact.name,
          label: importantDate.label,
          date: upcomingDate,
          daysUntil,
        });
      }
    });
  });

  return upcoming.sort((a, b) => a.daysUntil - b.daysUntil);
};

export const calculateHealthScore = (touchpoints, cadence) => {
  // Look at last 90 days of touchpoints
  const ninetyDaysAgo = new Date();
  ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

  const recentTouchpoints = touchpoints.filter(
    (tp) => new Date(tp.date) >= ninetyDaysAgo
  );

  if (recentTouchpoints.length === 0) return 'red';

  const cadenceDays = CADENCE_DAYS[cadence] || 30;
  const expectedTouchpoints = Math.floor(90 / cadenceDays);
  const actualTouchpoints = recentTouchpoints.length;

  // Count meaningful touchpoints (weighted more heavily)
  const meaningfulCount = recentTouchpoints.filter(
    (tp) => tp.type === 'meaningful'
  ).length;

  // Weighted score: meaningful = 1.5, light = 1
  const weightedScore = meaningfulCount * 1.5 + (actualTouchpoints - meaningfulCount);
  const ratio = weightedScore / expectedTouchpoints;

  if (ratio >= 0.8) return 'green';
  if (ratio >= 0.5) return 'yellow';
  return 'red';
};

export const isDormant = (lastContactDate, cadence) => {
  const daysOverdue = getDaysOverdue(lastContactDate, cadence);
  const cadenceDays = CADENCE_DAYS[cadence] || 30;
  // Dormant if 2x+ overdue (meaning days since contact >= 2 * cadence)
  return daysOverdue >= cadenceDays;
};

export const getTodayString = () => {
  return new Date().toISOString().split('T')[0];
};

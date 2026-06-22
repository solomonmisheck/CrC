/**
 * Declarative configuration for every church module.
 * The generic ResourcePage renders a table + create/edit form from this config,
 * so adding a module is mostly a matter of describing its fields here.
 *
 * Field types: text | textarea | number | date | datetime | email | select | checkbox
 */

export const MODULES = {
  members: {
    path: 'members',
    api: '/members',
    label: 'Members',
    icon: '👤',
    singular: 'Member',
    columns: [
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'phone', label: 'Phone' },
      { key: 'membershipStatus', label: 'Status', badge: true },
    ],
    fields: [
      { key: 'firstName', label: 'First Name', type: 'text', required: true },
      { key: 'lastName', label: 'Last Name', type: 'text', required: true },
      { key: 'email', label: 'Email', type: 'email' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'gender', label: 'Gender', type: 'select', options: ['male', 'female', 'other'] },
      { key: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
      { key: 'maritalStatus', label: 'Marital Status', type: 'select', options: ['single', 'married', 'divorced', 'widowed', 'other'] },
      { key: 'membershipStatus', label: 'Membership Status', type: 'select', options: ['visitor', 'regular', 'member', 'inactive', 'transferred'] },
      { key: 'occupation', label: 'Occupation', type: 'text' },
      { key: 'baptized', label: 'Baptized', type: 'checkbox' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },

  families: {
    path: 'families',
    api: '/families',
    label: 'Families',
    icon: '🏠',
    singular: 'Family',
    columns: [
      { key: 'name', label: 'Family Name' },
      { key: 'homePhone', label: 'Home Phone' },
    ],
    fields: [
      { key: 'name', label: 'Family Name', type: 'text', required: true },
      { key: 'homePhone', label: 'Home Phone', type: 'text' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },

  groups: {
    path: 'groups',
    api: '/groups',
    label: 'Groups & Ministries',
    icon: '👥',
    singular: 'Group',
    columns: [
      { key: 'name', label: 'Name' },
      { key: 'type', label: 'Type', badge: true },
      { key: 'meetingDay', label: 'Meets' },
    ],
    fields: [
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'type', label: 'Type', type: 'select', options: ['ministry', 'small_group', 'department', 'committee', 'class', 'other'] },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'meetingDay', label: 'Meeting Day', type: 'text' },
      { key: 'meetingTime', label: 'Meeting Time', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'isActive', label: 'Active', type: 'checkbox' },
    ],
  },

  events: {
    path: 'events',
    api: '/events',
    label: 'Events & Calendar',
    icon: '📅',
    singular: 'Event',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category', badge: true },
      { key: 'startDate', label: 'Start', type: 'datetime' },
      { key: 'location', label: 'Location' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'category', label: 'Category', type: 'select', options: ['service', 'meeting', 'conference', 'outreach', 'youth', 'social', 'other'] },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'startDate', label: 'Start Date/Time', type: 'datetime', required: true },
      { key: 'endDate', label: 'End Date/Time', type: 'datetime' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'isRecurring', label: 'Recurring', type: 'checkbox' },
    ],
  },

  attendance: {
    path: 'attendance',
    api: '/attendance',
    label: 'Attendance',
    icon: '✅',
    singular: 'Attendance Record',
    columns: [
      { key: 'serviceName', label: 'Service' },
      { key: 'date', label: 'Date', type: 'date' },
      { key: 'totalCount', label: 'Total' },
    ],
    fields: [
      { key: 'serviceName', label: 'Service Name', type: 'text', required: true },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'counts.adults', label: 'Adults', type: 'number' },
      { key: 'counts.youth', label: 'Youth', type: 'number' },
      { key: 'counts.children', label: 'Children', type: 'number' },
      { key: 'counts.visitors', label: 'Visitors', type: 'number' },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },

  donations: {
    path: 'donations',
    api: '/donations',
    label: 'Giving & Finance',
    icon: '💰',
    singular: 'Donation',
    columns: [
      { key: 'donorName', label: 'Donor' },
      { key: 'amount', label: 'Amount', money: true },
      { key: 'fund', label: 'Fund', badge: true },
      { key: 'method', label: 'Method' },
      { key: 'date', label: 'Date', type: 'date' },
    ],
    fields: [
      { key: 'donorName', label: 'Donor Name', type: 'text' },
      { key: 'amount', label: 'Amount', type: 'number', required: true },
      { key: 'currency', label: 'Currency', type: 'text' },
      { key: 'fund', label: 'Fund', type: 'select', options: ['tithe', 'offering', 'building', 'missions', 'charity', 'pledge', 'other'] },
      { key: 'method', label: 'Method', type: 'select', options: ['cash', 'card', 'bank_transfer', 'mobile_money', 'cheque', 'online'] },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'reference', label: 'Reference', type: 'text' },
      { key: 'note', label: 'Note', type: 'textarea' },
    ],
  },

  sermons: {
    path: 'sermons',
    api: '/sermons',
    label: 'Sermons & Media',
    icon: '🎙️',
    singular: 'Sermon',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'speaker', label: 'Speaker' },
      { key: 'series', label: 'Series' },
      { key: 'date', label: 'Date', type: 'date' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'speaker', label: 'Speaker', type: 'text', required: true },
      { key: 'series', label: 'Series', type: 'text' },
      { key: 'scripture', label: 'Scripture', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'date', label: 'Date', type: 'date', required: true },
      { key: 'audioUrl', label: 'Audio URL', type: 'text' },
      { key: 'videoUrl', label: 'Video URL', type: 'text' },
      { key: 'notesUrl', label: 'Notes URL', type: 'text' },
    ],
  },

  prayers: {
    path: 'prayers',
    api: '/prayers',
    label: 'Prayer Requests',
    icon: '🙏',
    singular: 'Prayer Request',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category', badge: true },
      { key: 'status', label: 'Status', badge: true },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'requesterName', label: 'Requester Name', type: 'text' },
      { key: 'details', label: 'Details', type: 'textarea' },
      { key: 'category', label: 'Category', type: 'select', options: ['health', 'family', 'financial', 'spiritual', 'thanksgiving', 'other'] },
      { key: 'status', label: 'Status', type: 'select', options: ['open', 'praying', 'answered', 'closed'] },
      { key: 'isAnonymous', label: 'Anonymous', type: 'checkbox' },
      { key: 'isPrivate', label: 'Private (staff only)', type: 'checkbox' },
    ],
  },

  announcements: {
    path: 'announcements',
    api: '/announcements',
    label: 'Announcements',
    icon: '📢',
    singular: 'Announcement',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'audience', label: 'Audience', badge: true },
      { key: 'priority', label: 'Priority', badge: true },
      { key: 'publishDate', label: 'Published', type: 'date' },
    ],
    fields: [
      { key: 'title', label: 'Title', type: 'text', required: true },
      { key: 'body', label: 'Body', type: 'textarea', required: true },
      { key: 'audience', label: 'Audience', type: 'select', options: ['all', 'members', 'leaders', 'staff', 'group'] },
      { key: 'priority', label: 'Priority', type: 'select', options: ['low', 'normal', 'high', 'urgent'] },
      { key: 'publishDate', label: 'Publish Date', type: 'date' },
      { key: 'expiryDate', label: 'Expiry Date', type: 'date' },
      { key: 'isPublished', label: 'Published', type: 'checkbox' },
    ],
  },

  volunteers: {
    path: 'volunteers',
    api: '/volunteers',
    label: 'Volunteer Scheduling',
    icon: '🤝',
    singular: 'Volunteer Assignment',
    columns: [
      { key: 'role', label: 'Role' },
      { key: 'team', label: 'Team' },
      { key: 'serviceDate', label: 'Service Date', type: 'date' },
      { key: 'status', label: 'Status', badge: true },
    ],
    fields: [
      { key: 'role', label: 'Role', type: 'text', required: true },
      { key: 'team', label: 'Team', type: 'text' },
      { key: 'serviceDate', label: 'Service Date', type: 'date', required: true },
      { key: 'status', label: 'Status', type: 'select', options: ['scheduled', 'confirmed', 'declined', 'completed', 'no_show'] },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },

  'child-checkin': {
    path: 'child-checkin',
    api: '/child-checkin',
    label: "Children's Check-in",
    icon: '🧒',
    singular: 'Check-in Record',
    columns: [
      { key: 'guardianName', label: 'Guardian' },
      { key: 'classroom', label: 'Classroom' },
      { key: 'securityCode', label: 'Code', badge: true },
      { key: 'status', label: 'Status', badge: true },
    ],
    fields: [
      { key: 'guardianName', label: 'Guardian Name', type: 'text' },
      { key: 'classroom', label: 'Classroom', type: 'text' },
      { key: 'securityCode', label: 'Security Code', type: 'text', required: true },
      { key: 'allergies', label: 'Allergies', type: 'text' },
      { key: 'status', label: 'Status', type: 'select', options: ['checked_in', 'checked_out'] },
      { key: 'notes', label: 'Notes', type: 'textarea' },
    ],
  },
};

// Sidebar order
export const MODULE_ORDER = [
  'members',
  'families',
  'groups',
  'events',
  'attendance',
  'donations',
  'sermons',
  'prayers',
  'announcements',
  'volunteers',
  'child-checkin',
];

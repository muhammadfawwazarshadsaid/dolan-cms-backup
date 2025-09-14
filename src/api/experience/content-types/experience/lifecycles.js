const policies = {
  Flexible: [
    "- Can be canceled up to 24 hours before the scheduled departure.",
    "- If canceled less than 24 hours before, no refund is given.",
    "- Any changes made less than 24 hours before, including departure date or accommodations, will not be approved."
  ],
  "Non-Refundable": [
    "- No refund will be given, and no changes are allowed for any reason."
  ],
  Moderate: [
    "- For a full refund, cancellation must be made at least 4 days before the scheduled departure.",
    "- If canceled less than 4 days before departure, no refund will be given.",
    "- Any changes made less than 4 days before departure will not be approved."
  ],
  Strict: [
    "- For a full refund, cancellation must be made at least 7 days before the scheduled departure.",
    "- For a 50% refund, cancellation must be made 3–6 days before the scheduled departure.",
    "- If canceled less than 2 days before departure, no refund will be given.",
    "- Any changes made less than 3 days before departure will not be approved."
  ]
};

export default {
  async beforeCreate(event) {
    const { data } = event.params;

    // Meeting point validation
    if (!data.pickup_available && !data.meeting_point) {
      throw new Error('Meeting point is required if pickup is not available.');
    }

    // UID generation
    if (!data.uid) {
      const primary = data.primary_category?.toUpperCase() || 'GEN';
      const location = (data.location || 'LOC').toUpperCase().replace(/\s+/g, '');
      const count = await strapi.db.query('api::experience.experience').count({
        where: { primary_category: data.primary_category, location: data.location }
      });
      data.uid = `${primary}-${location}-${(count + 1).toString().padStart(3, '0')}`;
    }

    // Auto-populate cancellation policy
    if (data.cancellation_policy_type) {
      data.cancellation_policy = policies[data.cancellation_policy_type].map(line => ({
        type: 'text',
        data: line
      }));
    }
  },

  async beforeUpdate(event) {
    const { data } = event.params;

    // Meeting point validation
    if ('pickup_available' in data && !data.pickup_available && !data.meeting_point) {
      throw new Error('Meeting point is required if pickup is not available.');
    }

    // Optional UID regeneration
    if (('primary_category' in data || 'location' in data) && (!data.uid || data.uid === '')) {
      const primary = data.primary_category?.toUpperCase() || 'GEN';
      const location = (data.location || 'LOC').toUpperCase().replace(/\s+/g, '');
      const count = await strapi.db.query('api::experience.experience').count({
        where: { primary_category: data.primary_category, location: data.location }
      });
      data.uid = `${primary}-${location}-${(count + 1).toString().padStart(3, '0')}`;
    }

    // Auto-populate cancellation policy
    if (data.cancellation_policy_type) {
      data.cancellation_policy = policies[data.cancellation_policy_type].map(line => ({
        type: 'text',
        data: line
      }));
    }
  }
};

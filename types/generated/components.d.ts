import type { Schema, Struct } from '@strapi/strapi';

export interface ProductAddon extends Struct.ComponentSchema {
  collectionName: 'components_experience_addons';
  info: {
    description: 'Optional upgrade or additional service for an experience';
    displayName: 'Addon';
  };
  attributes: {
    applies_to: Schema.Attribute.Enumeration<['Per Person', 'Per Group']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Per Person'>;
    available: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    description: Schema.Attribute.Blocks;
    max_group_size: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<5>;
    price: Schema.Attribute.BigInteger &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<123>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductBestPaired extends Struct.ComponentSchema {
  collectionName: 'best_paired';
  info: {
    description: 'Optional experiences that pair well with this one, for AI learning';
    displayName: 'Best Paired With';
  };
  attributes: {
    experience: Schema.Attribute.Relation<
      'oneToOne',
      'api::experience.experience'
    > &
      Schema.Attribute.Required;
    note: Schema.Attribute.String & Schema.Attribute.DefaultTo<''>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'product.addon': ProductAddon;
      'product.best-paired': ProductBestPaired;
    }
  }
}

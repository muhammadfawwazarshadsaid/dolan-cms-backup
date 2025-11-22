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

export interface ProductCommission extends Struct.ComponentSchema {
  collectionName: 'components_product_commissions';
  info: {
    description: 'Dolan commission details, either percentage or fixed amount';
    displayName: 'Commission';
  };
  attributes: {
    currency: Schema.Attribute.Enumeration<['IDR', 'USD', 'EUR']> &
      Schema.Attribute.DefaultTo<'IDR'>;
    type: Schema.Attribute.Enumeration<['percentage', 'fixed']> &
      Schema.Attribute.Required;
    value: Schema.Attribute.Decimal & Schema.Attribute.Required;
  };
}

export interface ProductItineraryDay extends Struct.ComponentSchema {
  collectionName: 'components_product_itinerary_days';
  info: {
    description: 'Day-by-day itinerary with time, title, and description';
    displayName: 'Itinerary Day';
  };
  attributes: {
    day: Schema.Attribute.Integer & Schema.Attribute.Required;
    description: Schema.Attribute.Text;
    time: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ProductPricingTier extends Struct.ComponentSchema {
  collectionName: 'components_product_pricing_tiers';
  info: {
    displayName: 'Pricing Tier';
    icon: 'money';
  };
  attributes: {
    currency: Schema.Attribute.Enumeration<['IDR', 'USD', 'EUR']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'IDR'>;
    max_group_size: Schema.Attribute.Integer & Schema.Attribute.Required;
    min_group_size: Schema.Attribute.Integer & Schema.Attribute.Required;
    price: Schema.Attribute.BigInteger & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'product.addon': ProductAddon;
      'product.best-paired': ProductBestPaired;
      'product.commission': ProductCommission;
      'product.itinerary-day': ProductItineraryDay;
      'product.pricing-tier': ProductPricingTier;
    }
  }
}

import Dexie, { Table } from 'dexie';
import {
  BusinessProfile,
  Party,
  CatalogItem,
  Transaction,
  PlanBinding,
  AppSettings,
} from '../types';

export class UniversalBusinessDeskDB extends Dexie {
  businessProfile!: Table<BusinessProfile, string>;
  parties!: Table<Party, string>;
  catalogItems!: Table<CatalogItem, string>;
  transactions!: Table<Transaction, string>;
  planBindings!: Table<PlanBinding, string>;
  appSettings!: Table<AppSettings, string>;

  constructor() {
    super('UniversalBusinessDeskDB');
    this.version(1).stores({
      businessProfile: 'id',
      parties: 'id, type',
      catalogItems: 'id, kind',
      transactions: 'id, type, partyId, createdAt',
      planBindings: 'id, partyId, status',
      appSettings: 'id',
    });
  }
}

export const db = new UniversalBusinessDeskDB();

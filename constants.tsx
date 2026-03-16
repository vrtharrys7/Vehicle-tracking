
import React from 'react';
import { LayoutDashboard, Car, QrCode, RotateCcw, Bell, User, Building2, ShieldCheck, Users, Settings2 } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home / Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'management', label: 'Vehicle Management', icon: <Car size={20} /> },
  { id: 'process', label: 'Vehicle Process', icon: <QrCode size={20} /> },
  { id: 'revert', label: 'Revert Process', icon: <RotateCcw size={20} /> },
  { id: 'process_master', label: 'Vehicle Process Master', icon: <Settings2 size={20} /> },
  { id: 'dealer_mgmt', label: 'Dealer Management', icon: <Building2 size={20} /> },
  { id: 'role_mgmt', label: 'Role Management', icon: <ShieldCheck size={20} /> },
  { id: 'user_mgmt', label: 'User Management', icon: <Users size={20} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
  { id: 'account', label: 'Account Settings', icon: <User size={20} /> },
];

export const PROCESS_ORDER = [
  'SOURCING',
  'TRANSFER_RETAIL_DLR_1',
  'TRANSFER_DLR_SVC',
  'REFURB_INSPECTION',
  'REFURBISHMENT',
  'TRANSFER_RETAIL_DLR_2',
  'PROCARE',
  'DISPLAY',
  'RETAIL_SALE'
];


import React from 'react';

export const COLORS = {
  primary: '#13ec80',
  gold: '#D4AF37',
  navy: '#0B1120',
  surface: '#151e32'
};

export const SAMPLE_ASSETS = [
  { id: '1', name: 'Biệt thự Thảo Điền', type: 'Bất động sản', value: '$850,000', status: 'verified', icon: 'home' },
  { id: '2', name: 'TK Tiết kiệm VCB', type: 'Tài chính', value: '$200,000', status: 'verified', icon: 'account_balance' },
  { id: '3', name: 'Ví lạnh Ledger', type: 'Kỹ thuật số', value: '$200,000', status: 'locked', icon: 'token' },
];

export const SAMPLE_HEIRS = [
  { id: '1', name: 'Nguyễn Thị Mai', relationship: 'Vợ', allocation: 50, status: 'verified', avatar: 'https://picsum.photos/100/100?random=1' },
  { id: '2', name: 'Trần Văn Nam', relationship: 'Con trai', allocation: 25, status: 'verified', avatar: 'https://picsum.photos/100/100?random=2' },
  { id: '3', name: 'Trần Ngọc Lan', relationship: 'Con gái', allocation: 10, status: 'pending', avatar: 'https://picsum.photos/100/100?random=3' },
];

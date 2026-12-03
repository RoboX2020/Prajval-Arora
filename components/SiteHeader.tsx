import React from 'react';
import { WrappedHeader } from './WrappedHeader';

export type HeaderNavItem = { href: string; label: string };

// Kept for existing imports; every page now shares the Wrapped header.
export const SiteHeader: React.FC<{ nav?: HeaderNavItem[]; archiveLabel?: string }> = () => <WrappedHeader />;

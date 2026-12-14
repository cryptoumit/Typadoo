import type { SnippetGroup, SnippetLibrary, TypadooSettings } from '../types';
import { LIBRARY_SCHEMA_VERSION } from './schema';

const DEFAULT_GROUPS: Array<Pick<SnippetGroup, 'id' | 'name'>> = [
  { id: 'group-general-support', name: 'General Support' },
  { id: 'group-troubleshooting', name: 'Troubleshooting' },
  { id: 'group-account-security', name: 'Account & Security' },
  { id: 'group-payments-billing', name: 'Payments & Billing' },
  { id: 'group-escalations', name: 'Escalations' },
  { id: 'group-follow-ups', name: 'Follow-ups' },
  { id: 'group-internal-notes', name: 'Internal Notes' },
];

const DEFAULT_TEST_SNIPPETS: Array<{
  id: string;
  title: string;
  shortcut: string;
  content: string;
  groupId: string;
}> = [
  {
    id: 'snippet-test-general-support',
    title: 'Test snippet: General Support',
    shortcut: ';test-support',
    content: 'This is a Typadoo test snippet for General Support.',
    groupId: 'group-general-support',
  },
  {
    id: 'snippet-test-troubleshooting',
    title: 'Test snippet: Troubleshooting',
    shortcut: ';test-troubleshooting',
    content: 'This is a Typadoo test snippet for Troubleshooting.',
    groupId: 'group-troubleshooting',
  },
  {
    id: 'snippet-test-account-security',
    title: 'Test snippet: Account & Security',
    shortcut: ';test-security',
    content: 'This is a Typadoo test snippet for Account & Security.',
    groupId: 'group-account-security',
  },
  {
    id: 'snippet-test-payments-billing',
    title: 'Test snippet: Payments & Billing',
    shortcut: ';test-billing',
    content: 'This is a Typadoo test snippet for Payments & Billing.',
    groupId: 'group-payments-billing',
  },
  {
    id: 'snippet-test-escalations',
    title: 'Test snippet: Escalations',
    shortcut: ';test-escalation',
    content: 'This is a Typadoo test snippet for Escalations.',
    groupId: 'group-escalations',
  },
  {
    id: 'snippet-test-follow-ups',
    title: 'Test snippet: Follow-ups',
    shortcut: ';test-followup',
    content: 'This is a Typadoo test snippet for Follow-ups.',
    groupId: 'group-follow-ups',
  },
  {
    id: 'snippet-test-internal-notes',
    title: 'Test snippet: Internal Notes',
    shortcut: ';test-internal',
    content: 'This is a Typadoo test snippet for Internal Notes.',
    groupId: 'group-internal-notes',
  },
];

export function createDefaultLibrary(now = new Date()): SnippetLibrary {
  const timestamp = now.toISOString();
  const groups: SnippetGroup[] = DEFAULT_GROUPS.map((group, index) => ({
    ...group,
    sortOrder: index,
    createdAt: timestamp,
    updatedAt: timestamp,
    isDefault: true,
  }));
  const settings: TypadooSettings = {
    triggerMode: 'space',
    expandOnSpace: true,
    expandOnTab: false,
    requireExplicitTrigger: true,
    defaultGroupId: groups[0].id,
    shortcutPrefix: ';',
    debugMode: false,
    theme: 'system',
  };
  const snippets = DEFAULT_TEST_SNIPPETS.map((snippet) => ({
    ...snippet,
    description: 'Example snippet for trying Typadoo expansion. Edit or delete it anytime.',
    tags: ['example', 'test'],
    status: 'enabled' as const,
    favorite: false,
    createdAt: timestamp,
    updatedAt: timestamp,
    usageCount: 0,
  }));

  return {
    version: LIBRARY_SCHEMA_VERSION,
    snippets,
    groups,
    settings,
  };
}

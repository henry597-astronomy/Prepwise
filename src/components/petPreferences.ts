export const PET_AVATARS = [
  { id: 'cat', label: 'Professor Cat', emoji: '' },
  { id: 'fox', label: 'Curious Fox', emoji: '🦊' },
  { id: 'owl', label: 'Wise Owl', emoji: '🦉' },
  { id: 'panda', label: 'Study Panda', emoji: '🐼' },
] as const;

export const PET_THEMES = [
  { id: 'violet', label: 'Violet', color: '#8c68f5' },
  { id: 'ocean', label: 'Ocean', color: '#36a8e0' },
  { id: 'sunset', label: 'Sunset', color: '#f28a64' },
  { id: 'mint', label: 'Mint', color: '#43c99a' },
] as const;

export type PetAvatar = (typeof PET_AVATARS)[number]['id'];
export type PetTheme = (typeof PET_THEMES)[number]['id'];

export function isPetAvatar(value: string | null): value is PetAvatar {
  return PET_AVATARS.some((avatar) => avatar.id === value);
}

export function isPetTheme(value: string | null): value is PetTheme {
  return PET_THEMES.some((theme) => theme.id === value);
}

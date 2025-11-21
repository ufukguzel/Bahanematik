export enum ExcuseCategory {
  GENERAL = 'Genel',
  WORK = 'İş/Ofis',
  SOCIAL = 'Sosyal Buluşma',
  FAMILY = 'Aile Ziyareti',
  RELATIONSHIP = 'İlişki'
}

export interface ExcuseResponse {
  text: string;
}

export interface ButtonProps {
  onClick: () => void;
  isLoading: boolean;
}

export interface CategorySelectorProps {
  selected: ExcuseCategory;
  onSelect: (category: ExcuseCategory) => void;
  disabled: boolean;
}

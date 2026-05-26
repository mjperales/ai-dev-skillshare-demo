export type BadgeConfig = {
  /**
   * The text displayed inside the badge
   */
  label: string;
  /**
   * The visual style of the badge
   * @default "default"
   */
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
};

export type ActionConfig = {
  /**
   * The text label of the action button
   */
  label: string;
  /**
   * Callback fired when the button is clicked
   */
  onClick: () => void;
  /**
   * The visual style of the button
   * @default "default"
   */
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
};

export type PageTitleRecipeProps = {
  /**
   * The main page heading rendered as an H1
   */
  title: string;
  /**
   * Optional badge displayed inline next to the heading
   */
  badge?: BadgeConfig;
  /**
   * Descriptive text displayed below the heading
   */
  description: string;
  /**
   * Exactly three action buttons rendered as a labelled list
   */
  actions: [ActionConfig, ActionConfig, ActionConfig];
  /**
   * Accessible label for the actions group
   * @default "actions"
   */
  actionsLabel?: string;
};

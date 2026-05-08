export type ArticleCardRecipeProps = {
  /**
   * The title of the article
   */
  title: string;
  /**
   * The description of the article
   */
  description: string;
  /**
   * The text to display in the footer
   */
  footerText?: string;
  /**
   * The configuration for the button, including the label and the onClick handler
   */
  buttonConfig: {
    label: string;
    onClick: () => void;
  };
  /**
   * The configuration for the image, including the alt text, source URL, height, and width
   */
  imageConfig: {
    alt: string;
    src: string;
    height: number;
    width: number;
  };
};

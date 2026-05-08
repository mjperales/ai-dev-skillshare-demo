import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

import type { ArticleCardRecipeProps } from './ArticleCard.types';

export const ArticleCard = ({
  title,
  description,
  footerText,
  imageConfig = {
    alt: '',
    src: 'https://placehold.co/400',
    height: 400,
    width: 400,
  },
  buttonConfig,
}: ArticleCardRecipeProps) => {
  const { src, alt, height, width } = imageConfig;
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Image alt={alt} src={src} height={height} width={width} />
        <CardDescription className="m-4">{description}</CardDescription>
        <Button className="w-full" variant="outline" onClick={buttonConfig.onClick}>
          {buttonConfig.label}
        </Button>
      </CardContent>
      {footerText && <CardFooter>{footerText}</CardFooter>}
    </Card>
  );
};

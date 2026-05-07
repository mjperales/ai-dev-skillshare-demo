import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { ArticleCardRecipeProps } from './ArticleCard.types'

export const ArticleCard = ({ title, description, footerText }: ArticleCardRecipeProps) => {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
      {footerText && (
        <CardFooter>
          {footerText}
        </CardFooter>
      )}
    </Card>
  )
}
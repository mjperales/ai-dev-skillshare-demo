import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

import type { ArticleCardRecipeProps } from './ArticleCard.types'

export const ArticleCard = ({ title, description, footerText }: ArticleCardRecipeProps) => {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
        <Button className="w-full mt-2" variant="outline">Read more</Button>
      </CardContent>
      {footerText && (
        <CardFooter>
          {footerText}
        </CardFooter>
      )}
    </Card>
  )
}
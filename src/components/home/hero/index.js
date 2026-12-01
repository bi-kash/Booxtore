import React from "react"
import { Box, useBreakpointValue, VStack } from "@chakra-ui/react"
import { ArrowForwardIcon } from "@chakra-ui/icons"

import HeroTitle from "./HeroTitle"
import HeroImage from "./HeroImage"
import HeroLayout from "./HeroLayout"
import HeroExcerpt from "./HeroExcerpt"
import HeroAuthorCategory from "./HeroAuthorCategory"
import ArticleTags from "@/components/article/ArticleTags"
import PrimaryButton from "@/components/buttons/PrimaryButton"
import { ARTICLE_ID_ROUTE } from "src/constanst/routes"

export function Hero({ article }) {
  const url = article?.image_url
  const textSize = useBreakpointValue({ base: "sm", lg: "md" })

  return (
    <HeroLayout>
      <VStack
        spacing={{ base: 2, md: 4 }}
        flex={1}
        pl={{ base: 0, xl: 8 }}
        py={{ base: 8, lg: 10, xl: 20 }}
        bgColor="transparent"
        justifyContent="center"
      >
        <HeroAuthorCategory
          authors={article?.authors}
          category={article?.category}
          textSize={textSize}
        />
        <HeroTitle title={article?.title} />
        <HeroExcerpt excerpt={article?.excerpt} textSize={textSize} />
        {article?.tags && article.tags.length > 0 && (
          <Box mb={2}>
            <ArticleTags tags={article.tags} size="sm" />
          </Box>
        )}
        <PrimaryButton
          href={ARTICLE_ID_ROUTE(article?.slug)}
          rightIcon={<ArrowForwardIcon />}
          bgColor="brand.primary"
          color="white"
          fontSize={textSize}
        >
          Read Now
        </PrimaryButton>
      </VStack>
      <HeroImage alt={article?.title} url={url} />
    </HeroLayout>
  )
}

export default Hero

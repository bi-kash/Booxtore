import Image from "next/image"
import { Flex } from "@chakra-ui/react"

export default function HeroImage({ url, alt }) {
  return (
    <Flex
      alignItems="center"
      justifyContent="center"
      gridArea="image"
      height={{ base: "30vh", md: "40vh", lg: "78vh" }}
      position="relative"
      transitionProperty="opacity"
      transitionDuration="300ms"
      width={{ base: "full", md: "30vw", lg: "35vw" }}
      bg="rgba(15, 76, 92, 0.06)"
      p={{ base: 4, md: 6 }}
    >
      <Image
        src={url}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 30vw, 35vw"
        style={{ objectFit: "contain", objectPosition: "center" }}
        quality={70}
      />
    </Flex>
  )
}

import { Box, Title } from "@mantine/core"

type TitleBlocProps = {
    text : string
}

export default function TitleBlock({text}: TitleBlocProps) { 
    return <Box bg={"blue"} h={100} w={50}>
                <Title order={1} bg={"grape"}>{text} Text</Title> 
            </Box>
}
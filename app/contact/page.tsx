import { Divider, Flex, Paper, Text, Textarea, TextInput, Title } from "@mantine/core";

export default function ContactPage() {
    return  <Paper 
                w={"50%"} 
                m={"auto"}
                p={"md"}
                display={"flex"}
                withBorder
                style={{flexDirection: "column"}}
                >
                <Title order={3}>{"CONTACT"}<Divider w={150} size={"md"}/></Title>
                <Flex direction="column" gap={"sm"}>
                    <Text>Une remarque, suggestion, une proposition de collaboration pour l’équipe ? C’est ici à contact@lesforts.com ou bien directement avec le formulaire ci-dessous</Text>
                    <Title order={3}>Formulaire de contact</Title>
                    <TextInput  
                        placeholder="Veuillez renseigner votre nom" 
                        // label={"e-mail"}
                        />
                    <TextInput  
                        placeholder="Veuillez renseigner votre e-mail" 
                        />
                    <TextInput  
                        placeholder="Veuillez renseigner le sujet de votre demande" 
                        // label={"e-mail"}
                        />
                    
                    <Textarea
                        label="Veuillez résumer brièvement l'objet de votre demande"
                        description="Input description"
                        // placeholder="Input placeholder"
                        />    
                </Flex>
            </Paper>
}
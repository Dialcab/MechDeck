
import PageLayout from '@/components/PageLayout'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

function Login() {
  return (
        <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
            <div>
                <PageLayout>Branding</PageLayout>
            </div>
            <div>
                <PageLayout title="MechDeck">
                <h5 className="text-2xl font-bold">Log in to your account</h5>
                <p className="text-muted-foreground text-xs">
                    Please enter your details
                </p>

                <FieldSet className="w-full max-w-xs">
                    <FieldGroup>
                        <Field className="my-2">
                            <FieldLabel htmlFor="username">Username</FieldLabel>
                            <Input id="username" type="text" placeholder="Username" />
                        </Field>
                        <Field className="my-2 mb-6">
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <Input id="password" type="password" placeholder="••••••••" />
                        </Field>
                        <Button type="submit">Login</Button>
                    </FieldGroup>
                </FieldSet>
                </PageLayout>
            </div>
            
        </div>
        
    
  )
}

export default Login
import PageLayout from '@/components/PageLayout'
import {Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from '@/components/ui/card'

import { useState } from 'react'
import api from '@/lib/api/axios'
import { useNavigate } from 'react-router'


function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('api/auth/login', {
        email,
        password,
      });

      const token = response.data.access || response.data.token;
      localStorage.setItem('access_token', token);

      navigate('/', { replace: true });
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageLayout>
        <Card className="w-full max-w-sm py-6">
          <CardHeader className="pb-4">
            <h1>MECHDECK LOGO</h1>
            <p className="text-3xl font-semibold">Welcome Back!</p>
            <p className="text-sm text-muted-foreground">Sign in to continue where you left off</p>
          </CardHeader>
          <CardContent>
            <FieldSet className="w-full px-3">
              <FieldGroup>
                <form onSubmit={handleLogin}>
                  {error && <p style={{ color: 'red' }}>{error}</p>}

                  <Field className="my-2">
                    <FieldLabel className="text-muted-foreground" htmlFor="email">Email address</FieldLabel>
                    <Input id="email" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </Field>
                  <Field className="my-2 mb-6">
                    <FieldLabel className="text-muted-foreground" htmlFor="password">Password</FieldLabel>
                    <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
                  </Field>

                  <Button className="w-full" type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Log In'}
                  </Button>
                </form>
              </FieldGroup>
            </FieldSet>
          </CardContent>
        </Card>
      </PageLayout>
    </div>
  )
}

export default Login
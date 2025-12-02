'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    const formData = new FormData(event.currentTarget);
    const deviceId = formData.get('deviceId') as string;
    const soldToken = formData.get('soldToken') as string;

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ deviceId, soldToken }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.status || 'Échec de l\'inscription');
      }

      setSuccess(true);
      
      // Auto login after successful registration
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);

    } catch (error) {
      setError(error instanceof Error ? error.message : 'Échec de l\'inscription');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600" />
          <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
            Créez votre compte
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ou{' '}
            <Link href="/auth/login" className="font-medium text-blue-600 hover:text-blue-500">
              connectez-vous à votre compte existant
            </Link>
          </p>
        </div>

        {success ? (
          <div className="rounded-lg bg-green-50 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  Compte créé avec succès !
                </h3>
                <p className="mt-2 text-sm text-green-700">
                  Vous serez redirigé vers votre tableau de bord...
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form className="mt-8 space-y-6" onSubmit={onSubmit}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="deviceId">Device ID *</Label>
                <Input
                  id="deviceId"
                  name="deviceId"
                  type="text"
                  required
                  placeholder="Ex: device_123456"
                  className="mt-1"
                />
                <p className="mt-2 text-sm text-gray-500">
                  Cet ID doit être unique et vous sera nécessaire pour vous connecter.
                </p>
              </div>

              <div>
                <Label htmlFor="soldToken">Jeton d'activation *</Label>
                <Input
                  id="soldToken"
                  name="soldToken"
                  type="text"
                  required
                  placeholder="Entrez votre code à 8 ou 10 caractères"
                  className="mt-1 uppercase"
                  maxLength={10}
                  minLength={8}
                />
                <p className="mt-2 text-sm text-gray-500">
                  Le jeton doit comporter 8 ou 10 caractères (lettres et chiffres).
                </p>
              </div>
            </div>

            {error && (
              <div className="rounded-md bg-red-50 p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">{error}</h3>
                  </div>
                </div>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Création du compte...' : 'Créer mon compte'}
            </Button>

            <div className="rounded-lg bg-blue-50 p-4">
              <h4 className="text-sm font-medium text-blue-800">Comment obtenir un jeton ?</h4>
              <ul className="mt-2 text-sm text-blue-700 list-disc list-inside space-y-1">
                <li>Les jetons sont fournis par votre établissement scolaire</li>
                <li>Ils peuvent être achetés auprès de nos partenaires officiels</li>
                <li>Chaque jeton est valable pour un seul compte</li>
              </ul>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
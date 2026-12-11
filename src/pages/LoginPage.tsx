import { useState, type FormEvent } from 'react';
import { BrandLogo } from '../components/common/BrandLogo';
import { InputField } from '../components/common/InputField';
import { supabase } from '../lib/supabase';

interface LoginPageProps {
  onGoToRegister: () => void;
}

export function LoginPage({ onGoToRegister }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (authError) {
      setError(
        authError.message === 'Invalid login credentials'
          ? 'Correo o contraseña incorrectos.'
          : authError.message
      );
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-gutter-md py-gutter-xl">
      <div className="w-full max-w-md rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg sm:p-gutter-xl">
        <header className="flex flex-col items-center text-center gap-gutter-sm mb-gutter-xl">
          <BrandLogo size="lg" />
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Libreta
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Inicia sesión para acceder a tus notas guardadas
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <InputField
            label="Correo electrónico"
            icon="mail"
            type="email"
            name="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="sofia@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            label="Contraseña"
            icon="lock"
            isPassword
            name="password"
            required
            autoComplete="current-password"
            placeholder="Introduce tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p
              role="alert"
              className="font-body text-body-md text-light-error bg-light-error-container px-gutter-md py-2 rounded-md"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
            </span>
          </button>
        </form>

        <footer className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            ¿Aún no tienes una libreta?
            <button
              type="button"
              onClick={onGoToRegister}
              className="font-label text-label-lg text-light-primary hover:underline ml-1 cursor-pointer"
            >
              Crear cuenta
            </button>
          </p>
        </footer>
      </div>
    </main>
  );
}

import { useState, type FormEvent } from 'react';
import { BrandLogo } from '../components/common/BrandLogo';
import { InputField } from '../components/common/InputField';
import { supabase } from '../lib/supabase';

interface RegisterPageProps {
  onGoToLogin: () => void;
}

export function RegisterPage({ onGoToLogin }: RegisterPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: name.trim(),
        },
      },
    });
    setLoading(false);

    if (signUpError) {
      setError(signUpError.message);
      return;
    }

    if (!data.session) {
      setSuccessMessage(
        'Cuenta creada. Revisa tu correo electrónico para confirmar tu cuenta antes de iniciar sesión.'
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
              Crear cuenta
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Empieza a organizar tus notas en Libreta
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <InputField
            label="Nombre"
            icon="person"
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Sofía Mendoza"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            autoComplete="new-password"
            placeholder="Mínimo 8 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <InputField
            label="Confirmar contraseña"
            icon="lock_reset"
            isPassword
            name="confirmPassword"
            required
            autoComplete="new-password"
            placeholder="Repite tu contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {error && (
            <p
              role="alert"
              className="font-body text-body-md text-light-error bg-light-error-container px-gutter-md py-2 rounded-md"
            >
              {error}
            </p>
          )}

          {successMessage && (
            <p
              role="status"
              className="font-body text-body-md text-light-on-secondary-container bg-light-secondary-container px-gutter-md py-2 rounded-md"
            >
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">
              {loading ? 'Creando cuenta...' : 'Registrarme'}
            </span>
          </button>
        </form>

        <footer className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant text-center">
          <p className="font-body text-body-md text-light-on-surface-variant">
            ¿Ya tienes cuenta?
            <button
              type="button"
              onClick={onGoToLogin}
              className="block sm:inline font-label text-label-lg text-light-primary hover:underline mt-1 sm:mt-0 sm:ml-1 cursor-pointer mx-auto"
            >
              Volver al inicio de sesión
            </button>
          </p>
        </footer>
      </div>
    </main>
  );
}

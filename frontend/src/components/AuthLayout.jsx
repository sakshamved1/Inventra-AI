import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Input } from './UI';
import BrandMark from './BrandMark';

const authInputClassName =
  '!rounded-lg !border-[#D9D6CC] !bg-[#FBFAF7] !px-4 !py-3 !text-[#252824] placeholder:!text-[#969990] focus:!border-[#A88B52] focus:!ring-[#A88B52]';

export const AuthInput = (props) => {
  const className = props.error
    ? `${authInputClassName} !border-red-500 focus:!border-red-500 focus:!ring-red-500`
    : authInputClassName;

  return <Input {...props} labelClassName="!text-[#51574F]" className={className} />;
};

export const AuthSubmitButton = ({ children, ...props }) => (
  <Button
    {...props}
    className="w-full !bg-[#202622] !text-[#F6F4EF] !shadow-[0_8px_20px_rgba(32,38,34,0.16)] hover:!bg-[#343D36] focus:!ring-[#A88B52]"
  >
    {children}
  </Button>
);

export const AuthLayout = ({ eyebrow, title, description, footer, children }) => (
  <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#202622] p-4 sm:p-8">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full opacity-20 blur-3xl"
      style={{ background: 'radial-gradient(circle, #B79A62 0%, transparent 68%)' }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-48 -right-32 h-[32rem] w-[32rem] rounded-full opacity-15 blur-3xl"
      style={{ background: 'radial-gradient(circle, #71816F 0%, transparent 68%)' }}
    />

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative w-full max-w-5xl overflow-hidden rounded-3xl shadow-[0_32px_100px_rgba(0,0,0,0.38)] md:grid md:grid-cols-[1fr_0.9fr]"
    >
      <section className="relative flex min-h-48 flex-col justify-between overflow-hidden bg-[#292F2A] p-7 text-[#F6F4EF] sm:p-10 md:min-h-[590px] md:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full border border-[#B79A62]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -right-10 h-52 w-52 rounded-full border border-[#B79A62]/20"
        />

        <Link className="relative flex items-center gap-3 self-start" to="/" aria-label="Inventra AI home">
          <BrandMark className="h-11 w-11 rounded-xl" />
          <span>
            <span className="block font-headline text-lg font-semibold tracking-tight">
              Inventra <span className="text-[#D0B477]">AI</span>
            </span>
            <span className="block text-xs tracking-[0.18em] text-[#B9BEB7]">
              INVENTORY, IN BETTER FOCUS
            </span>
          </span>
        </Link>

        <div className="relative hidden py-12 md:block">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#D0B477]">
            A CLEARER WAY FORWARD
          </p>
          <h2 className="max-w-md font-headline text-4xl font-semibold leading-tight tracking-tight text-[#F6F4EF]">
            Bring the moving pieces into{' '}
            <span className="font-editorial font-normal italic text-[#D0B477]">focus.</span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-[#C3C7C0]">
            Your inventory, operations, and next decisions—together in one considered workspace.
          </p>
        </div>

        <p className="relative hidden text-xs tracking-wide text-[#A7ADA4] md:block">
          MADE FOR THE EVERYDAY DETAILS
        </p>
        <p className="relative mt-7 font-editorial text-xl italic text-[#D0B477] md:hidden">
          A clearer way to manage what matters.
        </p>
      </section>

      <section className="bg-[#F6F4EF] px-7 py-9 sm:px-12 sm:py-12 md:flex md:flex-col md:justify-center">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-[#8D7446]">{eyebrow}</p>
          <h1 className="font-headline text-3xl font-semibold tracking-tight text-[#252824]">{title}</h1>
          <p className="mt-2 text-sm text-[#686D64]">{description}</p>
        </div>

        {children}
        <div className="mt-7 border-t border-[#E6E3DB] pt-6 text-center">{footer}</div>
      </section>
    </motion.div>
  </div>
);

export default AuthLayout;

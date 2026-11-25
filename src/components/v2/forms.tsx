import { ArrowRight } from "lucide-react";

import { FormSelect } from "@/components/site/form-select";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { TeamCopy } from "@/lib/content/team-copy";
import type { SiteContent } from "@/lib/site-content";

/* Light-ground form controls for the v2 pages: square, ink on paper, bronze focus. */

const label = "text-[13px] font-bold text-ink";
const control =
  "h-12 rounded-none border-rule bg-paper px-3.5 text-base text-ink shadow-none transition-colors placeholder:text-ink-soft/70 hover:border-ink/40 focus-visible:border-bronze focus-visible:ring-bronze/25 md:text-[15px]";
const menu = "rounded-none border-rule bg-paper text-ink shadow-[0_18px_40px_-20px_rgb(22_25_29/0.45)]";
const item = "rounded-none text-ink hover:bg-concrete focus:bg-concrete aria-selected:bg-bronze/12";

function Submit({ children }: { children: React.ReactNode }) {
  return (
    <button type="submit" className="mp-btn w-full cursor-pointer justify-center bg-bronze text-white hover:bg-bronze-deep">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </button>
  );
}

export function InquiryFormV2({ content }: { content: SiteContent["form"] }) {
  const keys = ["name", "company", "country", "email", "phone", "projectType", "workforce", "startDate"] as const;

  return (
    <Form className="bg-paper p-6 sm:p-8">
      <h2 className="text-2xl font-extrabold leading-tight">{content.title}</h2>
      <p className="mt-2 text-[15px] leading-7 text-ink-soft">{content.description}</p>
      <FieldGroup className="mt-7 grid gap-5 sm:grid-cols-2">
        {keys.map((key) => {
          const id = `inquiry-${key}`;
          return (
            <Field key={key} className={key === "name" ? "sm:col-span-2" : undefined}>
              <FieldLabel htmlFor={id} className={label}>
                {content.fields[key]}
              </FieldLabel>
              {key === "projectType" ? (
                <FormSelect
                  id={id}
                  name={key}
                  options={content.projectTypes}
                  placeholder={content.fields[key]}
                  className={`${control} data-[placeholder=true]:text-ink-soft/70`}
                  menuClassName={menu}
                  itemClassName={item}
                />
              ) : (
                <Input
                  id={id}
                  name={key}
                  className={control}
                  type={key === "email" ? "email" : key === "startDate" ? "date" : key === "phone" ? "tel" : "text"}
                  autoComplete={key === "name" ? "name" : key === "email" ? "email" : key === "phone" ? "tel" : key === "company" ? "organization" : undefined}
                />
              )}
            </Field>
          );
        })}
      </FieldGroup>
      <div className="mt-7">
        <Submit>{content.submit}</Submit>
      </div>
    </Form>
  );
}

export function TeamRequestFormV2({ copy, placeholder }: { copy: TeamCopy; placeholder: string }) {
  return (
    <Form className="bg-paper p-6 sm:p-8">
      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="team-industry" className={label}>{copy.industry}</FieldLabel>
          <FormSelect
            id="team-industry"
            name="industry"
            options={copy.industries}
            placeholder={copy.industry}
            className={`${control} data-[placeholder=true]:text-ink-soft/70`}
            menuClassName={menu}
            itemClassName={item}
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="team-people" className={label}>{copy.people}</FieldLabel>
          <Input id="team-people" name="people" className={control} placeholder="4–6 / 12 / 25" />
        </Field>
        <Field className="sm:col-span-2">
          <FieldLabel htmlFor="team-duration" className={label}>{copy.duration}</FieldLabel>
          <FormSelect
            id="team-duration"
            name="duration"
            options={copy.durations}
            placeholder={copy.duration}
            className={`${control} data-[placeholder=true]:text-ink-soft/70`}
            menuClassName={menu}
            itemClassName={item}
          />
        </Field>
        <Field className="sm:col-span-2">
          <FieldLabel htmlFor="team-message" className={label}>{copy.message}</FieldLabel>
          <Textarea
            id="team-message"
            name="message"
            placeholder={placeholder}
            className="min-h-32 rounded-none border-rule bg-paper px-3.5 py-3 text-base text-ink shadow-none placeholder:text-ink-soft/70 hover:border-ink/40 focus-visible:border-bronze focus-visible:ring-bronze/25 md:text-[15px]"
          />
        </Field>
      </FieldGroup>
      <div className="mt-7">
        <Submit>{copy.submit}</Submit>
      </div>
    </Form>
  );
}

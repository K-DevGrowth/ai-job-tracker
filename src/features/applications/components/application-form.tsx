"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { createApplication, updateApplication } from "../actions";
import { statusLabels, statusValues } from "../schema";
import type { getApplicationById } from "../queries";

type ApplicationFormProps = {
  application?: Awaited<ReturnType<typeof getApplicationById>>;
};

export default function ApplicationForm({ application }: ApplicationFormProps) {
  const action = application
    ? updateApplication.bind(null, application.id)
    : createApplication;

  const [state, formAction, isPending] = useActionState(action, {});
  const { fieldErrors, values } = state;

  return (
    <form action={formAction}>
      <FieldGroup>
        <Field data-invalid={!!fieldErrors?.company}>
          <FieldLabel htmlFor="company">Công ty</FieldLabel>
          <Input
            id="company"
            name="company"
            type="text"
            defaultValue={values?.company ?? application?.company}
            aria-invalid={!!fieldErrors?.company}
            required
          />
          <FieldError>{fieldErrors?.company?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!fieldErrors?.role}>
          <FieldLabel htmlFor="role">Vị trí ứng tuyển</FieldLabel>
          <Input
            id="role"
            name="role"
            type="text"
            defaultValue={values?.role ?? application?.role}
            aria-invalid={!!fieldErrors?.role}
            required
          />
          <FieldError>{fieldErrors?.role?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!fieldErrors?.status}>
          <FieldLabel htmlFor="status">Trạng thái</FieldLabel>
          <NativeSelect
            key={values?.status}
            id="status"
            name="status"
            defaultValue={values?.status ?? application?.status ?? "saved"}
            aria-invalid={!!fieldErrors?.status}
          >
            {statusValues.map((status) => (
              <NativeSelectOption key={status} value={status}>
                {statusLabels[status]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <FieldError>{fieldErrors?.status?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!fieldErrors?.jobUrl}>
          <FieldLabel htmlFor="jobUrl">Link tin tuyển dụng</FieldLabel>
          <Input
            id="jobUrl"
            name="jobUrl"
            type="url"
            defaultValue={values?.jobUrl ?? application?.jobUrl ?? ""}
            aria-invalid={!!fieldErrors?.jobUrl}
          />
          <FieldError>{fieldErrors?.jobUrl?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!fieldErrors?.location}>
          <FieldLabel htmlFor="location">Địa điểm</FieldLabel>
          <Input
            id="location"
            name="location"
            defaultValue={values?.location ?? application?.location ?? ""}
            aria-invalid={!!fieldErrors?.location}
          />
          <FieldError>{fieldErrors?.location?.[0]}</FieldError>
        </Field>

        <Field data-invalid={!!fieldErrors?.jdText}>
          <FieldLabel htmlFor="jdText">Mô tả công việc (JD)</FieldLabel>
          <Textarea
            id="jdText"
            name="jdText"
            rows={8}
            defaultValue={values?.jdText ?? application?.jdText ?? ""}
            aria-invalid={!!fieldErrors?.jdText}
          />
          <FieldError>{fieldErrors?.jdText?.[0]}</FieldError>
        </Field>

        <Field>
          <Button type="submit" disabled={isPending}>
            {isPending
              ? "Đang lưu..."
              : application
                ? "Lưu thay đổi"
                : "Thêm đơn ứng tuyển"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}

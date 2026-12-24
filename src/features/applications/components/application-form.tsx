"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createApplication } from "../actions";
import { useActionState } from "react";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { statusLabels, statusValues } from "../schema";

export default function ApplicationForm() {
  const [state, formAction, isPending] = useActionState(createApplication, {});
  const { fieldErrors, values } = state;

  return (
    <form action={formAction}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="company">Công ty</FieldLabel>
          <Input
            id="company"
            name="company"
            type="text"
            defaultValue={values?.company}
            required
          />
          <FieldError>{fieldErrors?.company?.[0]}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="role">Vị trí ứng tuyển</FieldLabel>
          <Input
            id="role"
            name="role"
            type="text"
            defaultValue={values?.role}
            required
          />
          <FieldError>{fieldErrors?.role?.[0]}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="status">Trạng thái</FieldLabel>
          <NativeSelect
            key={values?.status}
            id="status"
            name="status"
            defaultValue={values?.status ?? "saved"}
          >
            {statusValues.map((status) => (
              <NativeSelectOption key={status} value={status}>
                {statusLabels[status]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <FieldError>{fieldErrors?.status?.[0]}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="jobUrl">Link tin tuyển dụng</FieldLabel>
          <Input
            id="jobUrl"
            name="jobUrl"
            type="url"
            defaultValue={values?.jobUrl}
          />
          <FieldError>{fieldErrors?.jobUrl?.[0]}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="location">Địa điểm</FieldLabel>
          <Input
            id="location"
            name="location"
            defaultValue={values?.location}
          />
          <FieldError>{fieldErrors?.location?.[0]}</FieldError>
        </Field>
        <Field>
          <FieldLabel htmlFor="jdText">Mô tả công việc (JD)</FieldLabel>
          <Textarea
            id="jdText"
            name="jdText"
            rows={8}
            defaultValue={values?.jdText}
          />
          <FieldError>{fieldErrors?.jdText?.[0]}</FieldError>
        </Field>
        <Field>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Đang thêm..." : "Thêm đơn ứng tuyển"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}

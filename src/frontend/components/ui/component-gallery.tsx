"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Badge } from "@/frontend/components/ui/badge";
import { Button } from "@/frontend/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/frontend/components/ui/card";
import { Dialog } from "@/frontend/components/ui/dialog";
import { EmptyState } from "@/frontend/components/ui/empty-state";
import { ErrorState } from "@/frontend/components/ui/error-state";
import { Input } from "@/frontend/components/ui/input";
import { LoadingSkeleton } from "@/frontend/components/ui/loading-skeleton";
import { Progress } from "@/frontend/components/ui/progress";
import { RadioGroup } from "@/frontend/components/ui/radio-group";
import { Toast, toast } from "@/frontend/components/ui/toast";
import { usingMocks } from "@/frontend/services/api/client";
import { useSession } from "@/frontend/services/session/use-session";

export function ComponentGallery() {
  const t = useTranslations("ui.gallery");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [format, setFormat] = useState("predict");
  const { error, startSession, status } = useSession();

  const sessionStatus = {
    idle: t("sessionIdle"),
    loading: t("sessionLoading"),
    ready: t("sessionReady"),
    error: t("sessionError"),
  }[status];

  function showToast() {
    toast.success(t("toastMessage"));
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="font-mono text-mono-sm uppercase tracking-[0.16em] text-primary">
          {t("eyebrow")}
        </p>
        <h1 className="font-display text-3xl font-semibold text-on-surface sm:text-4xl">
          {t("title")}
        </h1>
        <p className="max-w-2xl font-body text-body-md text-on-surface-variant">
          {t("description")}
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("buttons")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Button>{t("primary")}</Button>
            <Button variant="secondary">{t("secondary")}</Button>
            <Button disabled>{t("disabled")}</Button>
            <Button variant="ghost">{t("secondary")}</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("badges")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="success">{t("sessionReady")}</Badge>
            <Badge variant="warning">{t("sessionLoading")}</Badge>
            <Badge variant="error">{t("sessionError")}</Badge>
            <Badge variant="neutral">{t("sessionIdle")}</Badge>
            <Badge variant="numeric">T09</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("cardTitle")}</CardTitle>
            <CardDescription>{t("cardDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Input label={t("inputLabel")} hint={t("inputHint")} />
            <RadioGroup
              name="exercise-format"
              label={t("radioLabel")}
              value={format}
              onValueChange={setFormat}
              options={[
                { value: "predict", label: t("radioFirst") },
                { value: "explain", label: t("radioSecond") },
              ]}
            />
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <span className="font-label text-label-lg text-on-surface">
                  {t("progressLabel")}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant">
                  {t("progressDescription")}
                </span>
              </div>
              <Progress value={3} max={5} label={t("progressLabel")} />
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("dialogTitle")}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setDialogOpen(true)}>
                {t("openDialog")}
              </Button>
              <Dialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                title={t("dialogTitle")}
                description={t("dialogDescription")}
                closeLabel={t("closeDialog")}
              >
                <Button onClick={() => setDialogOpen(false)}>
                  {t("closeDialog")}
                </Button>
              </Dialog>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("showToast")}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Button variant="secondary" onClick={showToast}>
                {t("showToast")}
              </Button>
              <Toast>{t("toastMessage")}</Toast>
            </CardContent>
          </Card>
        </div>

        <EmptyState
          title={t("emptyTitle")}
          description={t("emptyDescription")}
          action={{ label: t("emptyAction"), onClick: showToast }}
        />

        <Card>
          <CardHeader>
            <CardTitle>{t("loadingTitle")}</CardTitle>
          </CardHeader>
          <CardContent>
            <LoadingSkeleton label={t("loadingTitle")} />
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3">
          <ErrorState
            title={t("errorTitle")}
            description={t("errorDescription")}
            retryLabel={t("retry")}
            onRetry={showToast}
          />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{t("sessionTitle")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-start gap-3">
            <output aria-live="polite" className="font-body text-body-md">
              {sessionStatus}
            </output>
            {error ? (
              <p className="font-body text-body-sm text-error">
                {t("sessionError")}
              </p>
            ) : null}
            {!usingMocks ? (
              <p className="font-body text-body-sm text-on-surface-muted">
                {t("mocksDisabled")}
              </p>
            ) : null}
            <Button
              disabled={
                !usingMocks || status === "loading" || status === "ready"
              }
              onClick={() => void startSession()}
            >
              {t("startSession")}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  GraduationCap,
  Loader2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  commonInfoSchema,
  educationLevels,
  experienceLevels,
  professionalContributions,
  professionalSchema,
  studentInterests,
  studentSchema,
} from "@/lib/validations/registration";

const inputCls =
  "mt-1.5 w-full rounded-lg border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 transition focus:border-emerald-brand focus:outline-none focus:ring-2 focus:ring-emerald-brand/20";

export function RegistrationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedType, setSubmittedType] = useState(null);
  const [honeypot, setHoneypot] = useState("");

  const commonForm = useForm({
    resolver: zodResolver(commonInfoSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      gender: "",
      referralSource: "",
    },
  });

  const studentForm = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      dateOfBirth: "",
      educationLevel: "",
      institutionName: "",
      stream: "",
      careerInterests: "",
      interests: [],
    },
  });

  const professionalForm = useForm({
    resolver: zodResolver(professionalSchema),
    defaultValues: {
      profession: "",
      organization: "",
      yearsOfExperience: "",
      areaOfExpertise: "",
      contributionInterests: [],
      linkedinUrl: "",
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const resetAll = () => {
    setStep(1);
    setUserType(null);
    setSubmitError("");
    setSubmittedType(null);
    setHoneypot("");
    commonForm.reset();
    studentForm.reset();
    professionalForm.reset();
  };

  const handleClose = () => {
    resetAll();
    onClose();
  };

  if (!isOpen) return null;

  const progress = (step / 3) * 100;

  const handleNext = async () => {
    setSubmitError("");
    if (step === 1) {
      if (!userType) {
        setSubmitError("Please select whether you are registering as a Student or a Professional.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const valid = await commonForm.trigger();
      if (valid) setStep(3);
    }
  };

  const handleSubmit = async () => {
    setSubmitError("");
    const valid =
      userType === "student"
        ? await studentForm.trigger()
        : await professionalForm.trigger();
    if (!valid) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userType,
          commonInfo: commonForm.getValues(),
          typeSpecificInfo:
            userType === "student" ? studentForm.getValues() : professionalForm.getValues(),
          website: honeypot,
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Registration could not be completed.");
      }
      setSubmittedType(userType);
    } catch (err) {
      setSubmitError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const studentSelected = studentForm.watch("interests") || [];
  const toggleStudentInterest = (item) => {
    const updated = studentSelected.includes(item)
      ? studentSelected.filter((i) => i !== item)
      : [...studentSelected, item];
    studentForm.setValue("interests", updated, { shouldValidate: true });
  };

  const profSelected = professionalForm.watch("contributionInterests") || [];
  const toggleProfContribution = (item) => {
    const updated = profSelected.includes(item)
      ? profSelected.filter((i) => i !== item)
      : [...profSelected, item];
    professionalForm.setValue("contributionInterests", updated, { shouldValidate: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/60 p-0 backdrop-blur-[2px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-full w-full flex-col bg-white shadow-2xl sm:h-auto sm:max-h-[90vh] sm:max-w-lg sm:rounded-2xl sm:border sm:border-surface-border"
      >
        {/* Header */}
        <div className="shrink-0 border-b border-surface-border px-5 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="registration-modal-title" className="text-lg font-bold text-navy">
                Join SDI Ummeed
              </h2>
              {!submittedType && (
                <p className="text-xs text-ink-muted">Step {step} of 3</p>
              )}
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close registration modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface-paper hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {!submittedType && (
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-emerald-brand transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {submittedType ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-soft text-emerald-brand">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-navy">Registration Received</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
                Thank you for registering as a{" "}
                <span className="font-semibold text-navy">{submittedType}</span>. The SDI
                Ummeed team will review your details and connect with you soon.
              </p>
              <Button className="mt-6" onClick={handleClose}>
                Done
              </Button>
            </div>
          ) : (
            <>
              {submitError && (
                <div
                  role="alert"
                  className="mb-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-navy">
                      Select how you would like to participate
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      Choose your role so we can tailor relevant programs and opportunities.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        type: "student",
                        title: "Student",
                        desc: "Seek career guidance, mentorship, scholarships, and skill workshops.",
                        icon: GraduationCap,
                      },
                      {
                        type: "professional",
                        title: "Professional",
                        desc: "Contribute expertise as a mentor, speaker, trainer, or supporter.",
                        icon: Briefcase,
                      },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const selected = userType === opt.type;
                      return (
                        <button
                          key={opt.type}
                          type="button"
                          onClick={() => {
                            setUserType(opt.type);
                            setSubmitError("");
                          }}
                          className={cn(
                            "rounded-xl border-2 p-5 text-left transition",
                            selected
                              ? "border-emerald-brand bg-emerald-soft/60"
                              : "border-surface-border bg-white hover:border-navy/30"
                          )}
                        >
                          <div
                            className={cn(
                              "mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg",
                              selected
                                ? "bg-emerald-brand text-white"
                                : "bg-surface-paper text-navy"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="font-semibold text-navy">{opt.title}</div>
                          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                            {opt.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-navy">Personal Information</h3>
                    <p className="mt-1 text-sm text-ink-muted">Tell us how we can reach you.</p>
                  </div>
                  <div>
                    <label htmlFor="reg-fullName" className="text-sm font-medium text-navy">
                      Full Name *
                    </label>
                    <input
                      id="reg-fullName"
                      className={inputCls}
                      placeholder="Enter your full name"
                      {...commonForm.register("fullName")}
                    />
                    {commonForm.formState.errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">
                        {commonForm.formState.errors.fullName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="reg-email" className="text-sm font-medium text-navy">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      className={inputCls}
                      placeholder="name@example.com"
                      {...commonForm.register("email")}
                    />
                    {commonForm.formState.errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {commonForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="reg-phone" className="text-sm font-medium text-navy">
                        Mobile Number *
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        className={inputCls}
                        placeholder="10-digit mobile number"
                        {...commonForm.register("phone")}
                      />
                      {commonForm.formState.errors.phone && (
                        <p className="mt-1 text-xs text-red-600">
                          {commonForm.formState.errors.phone.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="reg-city" className="text-sm font-medium text-navy">
                        City *
                      </label>
                      <input
                        id="reg-city"
                        className={inputCls}
                        placeholder="e.g., Mumbai"
                        {...commonForm.register("city")}
                      />
                      {commonForm.formState.errors.city && (
                        <p className="mt-1 text-xs text-red-600">
                          {commonForm.formState.errors.city.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="reg-gender" className="text-sm font-medium text-navy">
                        Gender *
                      </label>
                      <select
                        id="reg-gender"
                        className={inputCls}
                        {...commonForm.register("gender")}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                      {commonForm.formState.errors.gender && (
                        <p className="mt-1 text-xs text-red-600">
                          {commonForm.formState.errors.gender.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="reg-referral" className="text-sm font-medium text-navy">
                        How did you hear about us?
                      </label>
                      <input
                        id="reg-referral"
                        className={inputCls}
                        placeholder="Friend, School, Social Media"
                        {...commonForm.register("referralSource")}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && userType === "student" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-navy">Student Details</h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      Share your current academic background and areas of interest.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="stu-dob" className="text-sm font-medium text-navy">
                        Date of Birth *
                      </label>
                      <input
                        id="stu-dob"
                        type="date"
                        className={inputCls}
                        {...studentForm.register("dateOfBirth")}
                      />
                      {studentForm.formState.errors.dateOfBirth && (
                        <p className="mt-1 text-xs text-red-600">
                          {studentForm.formState.errors.dateOfBirth.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="stu-level" className="text-sm font-medium text-navy">
                        Education Level *
                      </label>
                      <select
                        id="stu-level"
                        className={inputCls}
                        {...studentForm.register("educationLevel")}
                      >
                        <option value="">Select level</option>
                        {educationLevels.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                      {studentForm.formState.errors.educationLevel && (
                        <p className="mt-1 text-xs text-red-600">
                          {studentForm.formState.errors.educationLevel.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="stu-inst" className="text-sm font-medium text-navy">
                      School / College / University *
                    </label>
                    <input
                      id="stu-inst"
                      className={inputCls}
                      placeholder="Institution name"
                      {...studentForm.register("institutionName")}
                    />
                    {studentForm.formState.errors.institutionName && (
                      <p className="mt-1 text-xs text-red-600">
                        {studentForm.formState.errors.institutionName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="stu-stream" className="text-sm font-medium text-navy">
                      Stream / Major
                    </label>
                    <input
                      id="stu-stream"
                      className={inputCls}
                      placeholder="e.g., Science, Commerce, Arts, Engineering"
                      {...studentForm.register("stream")}
                    />
                  </div>
                  <div>
                    <label htmlFor="stu-career" className="text-sm font-medium text-navy">
                      Career Interests
                    </label>
                    <textarea
                      id="stu-career"
                      rows={2}
                      className={inputCls}
                      placeholder="Which career paths would you like to explore?"
                      {...studentForm.register("careerInterests")}
                    />
                  </div>
                  <fieldset>
                    <legend className="text-sm font-medium text-navy">
                      Areas of Interest *
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {studentInterests.map((item) => {
                        const checked = studentSelected.includes(item);
                        return (
                          <label
                            key={item}
                            className={cn(
                              "flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition",
                              checked
                                ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                                : "border-surface-border bg-white text-ink-subtle hover:bg-surface-paper"
                            )}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleStudentInterest(item)}
                              className="h-4 w-4 rounded border-slate-300 text-emerald-brand focus:ring-emerald-brand"
                            />
                            <span>{item}</span>
                          </label>
                        );
                      })}
                    </div>
                    {studentForm.formState.errors.interests && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {studentForm.formState.errors.interests.message}
                      </p>
                    )}
                  </fieldset>
                </div>
              )}

              {step === 3 && userType === "professional" && (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-semibold text-navy">Professional Details</h3>
                    <p className="mt-1 text-sm text-ink-muted">
                      Let us know your background and how you would like to contribute.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pro-title" className="text-sm font-medium text-navy">
                        Profession / Job Title *
                      </label>
                      <input
                        id="pro-title"
                        className={inputCls}
                        placeholder="e.g., Engineer, Doctor, Educator"
                        {...professionalForm.register("profession")}
                      />
                      {professionalForm.formState.errors.profession && (
                        <p className="mt-1 text-xs text-red-600">
                          {professionalForm.formState.errors.profession.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="pro-org" className="text-sm font-medium text-navy">
                        Organization / Company
                      </label>
                      <input
                        id="pro-org"
                        className={inputCls}
                        placeholder="Where do you work?"
                        {...professionalForm.register("organization")}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pro-exp" className="text-sm font-medium text-navy">
                        Years of Experience *
                      </label>
                      <select
                        id="pro-exp"
                        className={inputCls}
                        {...professionalForm.register("yearsOfExperience")}
                      >
                        <option value="">Select experience</option>
                        {experienceLevels.map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl}
                          </option>
                        ))}
                      </select>
                      {professionalForm.formState.errors.yearsOfExperience && (
                        <p className="mt-1 text-xs text-red-600">
                          {professionalForm.formState.errors.yearsOfExperience.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="pro-expertise" className="text-sm font-medium text-navy">
                        Area of Expertise *
                      </label>
                      <input
                        id="pro-expertise"
                        className={inputCls}
                        placeholder="e.g., Technology, Finance, Medicine"
                        {...professionalForm.register("areaOfExpertise")}
                      />
                      {professionalForm.formState.errors.areaOfExpertise && (
                        <p className="mt-1 text-xs text-red-600">
                          {professionalForm.formState.errors.areaOfExpertise.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="pro-linkedin" className="text-sm font-medium text-navy">
                      LinkedIn Profile URL
                    </label>
                    <input
                      id="pro-linkedin"
                      type="url"
                      className={inputCls}
                      placeholder="https://linkedin.com/in/yourprofile"
                      {...professionalForm.register("linkedinUrl")}
                    />
                    {professionalForm.formState.errors.linkedinUrl && (
                      <p className="mt-1 text-xs text-red-600">
                        {professionalForm.formState.errors.linkedinUrl.message}
                      </p>
                    )}
                  </div>
                  <fieldset>
                    <legend className="text-sm font-medium text-navy">
                      How would you like to contribute? *
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {professionalContributions.map((item) => {
                        const checked = profSelected.includes(item);
                        return (
                          <label
                            key={item}
                            className={cn(
                              "flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-xs font-medium transition",
                              checked
                                ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                                : "border-surface-border bg-white text-ink-subtle hover:bg-surface-paper"
                            )}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleProfContribution(item)}
                              className="h-4 w-4 rounded border-slate-300 text-emerald-brand focus:ring-emerald-brand"
                            />
                            <span>{item}</span>
                          </label>
                        );
                      })}
                    </div>
                    {professionalForm.formState.errors.contributionInterests && (
                      <p className="mt-1.5 text-xs text-red-600">
                        {professionalForm.formState.errors.contributionInterests.message}
                      </p>
                    )}
                  </fieldset>
                </div>
              )}

              {/* Honeypot */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label>
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {!submittedType && (
          <div className="flex shrink-0 items-center justify-between border-t border-surface-border bg-surface-paper px-5 py-3.5 sm:rounded-b-2xl sm:px-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1 || isSubmitting}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            {step < 3 ? (
              <Button size="sm" onClick={handleNext}>
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button size="sm" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    Complete Registration
                  </>
                )}
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

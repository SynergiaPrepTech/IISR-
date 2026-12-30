"use client";
import Link from "next/link";
import { FormError } from "@/components/forms/FormError";
import { TableSkeleton } from "@/components/feedback/skeletons/TableSkeleton";
import { StatusBadge } from "@/components/shared/data-display/StatusBadge";
import { actionStyles, note, prose, title } from "@/components/shared/styles";
import { formatDate, kolkataDate } from "@/utils/formatDate";
import { formatMoney } from "@/utils/formatMoney";
import { useOwnEnrollments } from "../hooks/useOwnEnrollments";
import type { Enrollment } from "../types/courses.types";

function Application({ item }: { item: Enrollment }) {
  const { course, payment, status } = item;
  return (
    <li className="border-rule max-phone:grid-cols-[1fr] grid grid-cols-[1fr_auto] items-start gap-x-8 gap-y-3 border-b py-6">
      <div className="min-w-0">
        <h3 className={`${title} text-title`}>{course.title}</h3>
        <p className={note}>
          {formatMoney(payment.amountPaid)} paid, reference {payment.transactionReference}
        </p>
        <p className={note}>
          Applied {formatDate(kolkataDate(new Date(item.createdAt)))}
        </p>
        {status === "approved" && (
          <>
            <p className={`${prose} mt-3`}>You are enrolled in this course.</p>
            <a
              className={`${actionStyles.plain} mt-1`}
              href={`/courses/${course.id}#course-notes`}
            >
              Open the course notes
            </a>
          </>
        )}
        {status === "rejected" && (
          <>
            <p className={`${prose} mt-3`}>
              <strong>Reason:</strong> {item.rejectionReason}
            </p>
            <a className={`${actionStyles.plain} mt-1`} href={"/courses/" + course.id}>
              Apply again
            </a>
          </>
        )}
      </div>
      <StatusBadge status={status} />
    </li>
  );
}
export function ApplicationList() {
  const { items, error, load } = useOwnEnrollments();
  if (error)
    return (
      <div className="grid gap-4">
        <FormError heading="Your applications did not load" message={error} />
        <button className={actionStyles.outline} onClick={() => void load()}>
          Try again
        </button>
      </div>
    );
  if (!items)
    return (
      <div role="status">
        <span className="sr-only">Loading your applications</span>
        <TableSkeleton rows={2} />
      </div>
    );
  if (!items.length)
    return (
      <div>
        <p className={`${prose} text-prose mb-5`}>You have not applied for a course.</p>
        <Link className={actionStyles.solid} href="/courses">
          See the courses
        </Link>
      </div>
    );
  return (
    <ul className="border-rule border-t">
      {items.map((item) => (
        <Application key={item.id} item={item} />
      ))}
    </ul>
  );
}

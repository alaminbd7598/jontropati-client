import { Search } from "lucide-react";
import type { Metadata } from "next";
import { deleteUser, setUserBlocked } from "@/actions";
import { RoleSelect } from "@/components/dashboard/admin-selects";
import { FilterLinks } from "@/components/dashboard/filter-links";
import { PageTitle } from "@/components/dashboard/page-title";
import { UserAvatar } from "@/components/ui/avatar";
import { ConfirmButton, ActionButton } from "@/components/ui/confirm-button";
import { Empty } from "@/components/ui/empty";
import { Pager } from "@/components/ui/pager";
import { api } from "@/lib/api";
import { day, plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Page, UserRow } from "@/lib/types";

export const metadata: Metadata = { title: "All Users" };
const PATH = "/dashboard/all-users";

export default async function AllUsersPage({ searchParams }: { searchParams: Promise<{ search?: string; role?: string; page?: string }> }) {
  const me = await requireUser(PATH, "admin");
  const { search, role, page } = await searchParams;
  const list = await api<Page<UserRow>>(`/users?${new URLSearchParams({ search: search ?? "", role: role ?? "", page: page ?? "1" })}`);
  return (
    <>
      <PageTitle title="All Users" text={plural(list.total, "account")} />
      <form action={PATH} className="mb-4 flex max-w-md gap-2">
        {role && <input type="hidden" name="role" value={role} />}
        <label className="relative flex-1">
          <span className="sr-only">Search by name or email</span>
          <Search size={20} aria-hidden className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted" />
          <input type="search" name="search" enterKeyHint="search" defaultValue={search} placeholder="Name or email" className="field h-12 pl-11!" />
        </label>
      </form>
      <FilterLinks path={PATH} name="role" value={role} keep={{ search }} options={[["", "All"], ["customer", "Customers"], ["owner", "Owners"], ["admin", "Admins"]]} />
      {list.items.length === 0 ? (
        <Empty title="No accounts found" text="Try another name, email or role." />
      ) : (
        <div className="panel overflow-x-auto">
          <table className="records">
            <thead>
              <tr><th>Name</th><th>Email</th><th>Role</th><th>Registered</th><th><span className="sr-only">Actions</span></th></tr>
            </thead>
            <tbody>
              {list.items.map((u) => {
                const self = u._id === me.id;
                return (
                  <tr key={u._id}>
                    <td className="lead-cell" data-label="">
                      <span className="flex items-center gap-3">
                        <UserAvatar name={u.name} image={u.image} />
                        <span className="font-semibold">
                          {u.name}
                          {self && <span className="font-normal text-muted"> (you)</span>}
                          {u.blocked && <span className="block text-sm text-[var(--bad)]">Suspended</span>}
                        </span>
                      </span>
                    </td>
                    <td data-label="Email" className="break-all">{u.email}</td>
                    <td data-label="Role">{self ? "Admin" : <RoleSelect userId={u._id} name={u.name} role={u.role ?? "customer"} />}</td>
                    <td data-label="Registered">{day(u.createdAt)}</td>
                    <td data-label="">
                      {!self && (
                        <div className="flex w-full justify-end gap-2">
                          <ConfirmButton
                            action={deleteUser.bind(null, u._id)}
                            title={`Delete ${u.name}?`}
                            text="The account is removed for good and can’t log in again."
                            confirmLabel="Delete"
                            done="Account deleted"
                            className="h-11"
                            label={`Delete ${u.name}`}
                          >
                            Delete
                          </ConfirmButton>
                          <ActionButton
                            action={setUserBlocked.bind(null, u._id, !u.blocked)}
                            done={u.blocked ? "Account restored" : "Account suspended"}
                            className="h-11"
                            label={`${u.blocked ? "Restore" : "Suspend"} ${u.name}`}
                          >
                            {u.blocked ? "Restore" : "Suspend"}
                          </ActionButton>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pager page={list.page} pages={list.pages} path={PATH} params={{ search, role }} />
    </>
  );
}

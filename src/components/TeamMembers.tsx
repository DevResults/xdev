import * as Auth from "@localfirst/auth"
import { useState } from "react"
import { useAuth } from "../hooks/useAuth"
import { useDocuments } from "@automerge/automerge-repo-react-hooks"
import { useRootDocument } from "../hooks/useRootDocument"
import { type Contact } from "../types"
import cx from "classnames"
import { by } from "../util/by"

export const TeamMembers = () => {
  const { user, team } = useAuth()

  const [rootDoc] = useRootDocument()

  // Team members
  const { contacts: contactIds = [] } = rootDoc ?? {}
  const contacts = useDocuments<Contact>(contactIds)

  const [members, setMembers] = useState(team.members())
  team.on("updated", () => setMembers(team.members()))

  // Logged in member
  const selfIsAdmin = team.has(user.userId) && team.memberIsAdmin(user.userId)

  const displayContacts = Object.values(contacts)
    .sort(by("lastName"))
    .map(contact => {
      const isMember = team.has(contact.userId)
      const member =
        isMember ? members.find(m => m.userId === contact.userId) : {}
      const isAdmin = isMember ? team.memberIsAdmin(contact.userId) : false
      const isSelf = contact.userId === user.userId
      const fullName = `${contact.firstName} ${contact.lastName}`
      const canChangeAdminStatus = selfIsAdmin && !isSelf
      return {
        ...contact,
        ...member,
        isMember,
        isAdmin,
        isSelf,
        canChangeAdminStatus,
        fullName,
      }
    })

  return (
    <>
      <table className="MemberTable w-full border-collapse text-sm my-3">
        <tbody>
          {/* One row per member */}
          {displayContacts.map(c => {
            return (
              <tr
                key={c.userId}
                className="border-t border-b border-gray-200 group"
              >
                {/* Admin icon */}
                <td className="w-2 cursor-pointer">
                  {
                    c.canChangeAdminStatus ?
                      // Admin users can toggle status for team members other than themselves
                      <button
                        disabled={!selfIsAdmin || c.isSelf}
                        onClick={() => {
                          if (c.isAdmin)
                            team.removeMemberRole(c.userId, Auth.ADMIN)
                          else team.addMemberRole(c.userId, Auth.ADMIN)
                        }}
                        title={
                          c.isAdmin ?
                            "Team admin (click to remove)"
                          : "Click to make team admin"
                        }
                        className={cx(`px-1 m-1 hover:opacity-25 `, {
                          "opacity-100": c.isAdmin,
                          "opacity-0 disabled:opacity-0": !c.isAdmin,
                        })}
                        children="👑"
                      />
                      // Admin status can't be toggled if self isn't admin, or if contact isn't on team, or if contact is self
                    : <span
                        title={
                          !c.isMember ? "Contact is not on team"
                          : c.isSelf ?
                            "You are team admin"
                          : c.isAdmin ?
                            "Member is team admin"
                          : "Member is not team admin"
                        }
                        className={cx({ "opacity-0": !c.isAdmin })}
                        children="👑"
                      />

                  }
                </td>

                {/* Name  */}
                <td className="p-2">
                  <span className="Name ml-1">{c.fullName}</span>
                </td>

                {/* Remove Button */}
                <td>
                  {c.isMember && selfIsAdmin && !c.isSelf ?
                    <button
                      title="Remove member from team"
                      className="hover:opacity-100 opacity-10 font-bold text-xs text-white bg-red-500 rounded-full w-4 h-4 "
                      onClick={() => {
                        team.remove(c.userId)
                      }}
                      children="⨉"
                    />
                  : null}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}

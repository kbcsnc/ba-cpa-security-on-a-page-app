const TABLE = "x_snc_security_t_1_request";
const FINDING_TABLE = "x_snc_security_t_1_finding";
const DOC_TABLE = "x_snc_security_t_1_document";

function getHeaders(): Record<string, string> {
  const token = (window as any).g_ck || "";
  return { Accept: "application/json", "X-UserToken": token };
}

/**
 * Get the current user's sys_id from the ServiceNow global NOW object.
 * On .do pages, window.NOW.user_id is always available.
 */
export function getCurrentUserId(): string {
  const w = window as any;
  return w.NOW?.user_id || w.NOW?.user?.userID || w.g_user?.userID || "";
}

/**
 * Async version with REST API fallback. Tries globals first (with brief
 * polling for late-loading UX framework), then queries sys_user via REST.
 */
export async function fetchCurrentUserId(): Promise<string> {
  // 1. Try globals immediately
  const immediate = getCurrentUserId();
  if (immediate) return immediate;

  // 2. Poll a few times — UX framework may inject NOW object slightly after module load
  for (let i = 0; i < 6; i++) {
    await new Promise(r => setTimeout(r, 300));
    const retry = getCurrentUserId();
    if (retry) return retry;
  }

  // 3. REST fallback — server evaluates javascript: expression in the query
  try {
    const res = await fetch(
      "/api/now/table/sys_user?sysparm_query=user_name%3Djavascript%3Ags.getUserName()&sysparm_limit=1&sysparm_fields=sys_id",
      { headers: getHeaders() }
    );
    if (res.ok) {
      const data = await res.json();
      const records = data.result || [];
      if (records.length > 0) {
        const uid = records[0].sys_id?.value || records[0].sys_id || "";
        // Cache it for subsequent calls
        if (uid) {
          const w = window as any;
          w.NOW = w.NOW || {};
          w.NOW.user_id = uid;
        }
        return uid;
      }
    }
  } catch (err) {
    console.error("[STM] fetchCurrentUserId REST fallback error:", err);
  }
  return "";
}

/**
 * Get the current user's display name.
 */
export function getCurrentUserName(): string {
  const w = window as any;
  return w.NOW?.user_display_name || w.NOW?.user_name || "";
}

export async function createRequest(data: Record<string, any>) {
  try {
    const res = await fetch(`/api/now/table/${TABLE}?sysparm_display_value=all`, {
      method: "POST",
      headers: { ...getHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] createRequest error:", err);
    throw err;
  }
}

export async function fetchMyRequests(userId: string) {
  try {
    const q = `u_requestor=${userId}^ORDERBYDESCsys_created_on`;
    const res = await fetch(
      `/api/now/table/${TABLE}?sysparm_display_value=all&sysparm_query=${encodeURIComponent(q)}`,
      { headers: getHeaders() }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data.result || [];
  } catch (err) {
    console.error("[STM] fetchMyRequests error:", err);
    return [];
  }
}

export async function fetchRequest(sysId: string) {
  try {
    const res = await fetch(
      `/api/now/table/${TABLE}/${sysId}?sysparm_display_value=all`,
      { headers: getHeaders() }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] fetchRequest error:", err);
    return null;
  }
}

export async function fetchFindings(requestId: string) {
  try {
    const q = `u_parent_request=${requestId}`;
    const res = await fetch(
      `/api/now/table/${FINDING_TABLE}?sysparm_display_value=all&sysparm_query=${encodeURIComponent(q)}`,
      { headers: getHeaders() }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result || [];
  } catch (err) {
    console.error("[STM] fetchFindings error:", err);
    return [];
  }
}

export async function fetchDocuments(requestId: string) {
  try {
    const q = `u_parent_request=${requestId}`;
    const res = await fetch(
      `/api/now/table/${DOC_TABLE}?sysparm_display_value=all&sysparm_query=${encodeURIComponent(q)}`,
      { headers: getHeaders() }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result || [];
  } catch (err) {
    console.error("[STM] fetchDocuments error:", err);
    return [];
  }
}

export async function updateRequest(sysId: string, data: Record<string, any>) {
  try {
    const res = await fetch(`/api/now/table/${TABLE}/${sysId}?sysparm_display_value=all`, {
      method: "PATCH",
      headers: { ...getHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] updateRequest error:", err);
    throw err;
  }
}

export async function updateFinding(sysId: string, data: Record<string, any>) {
  try {
    const res = await fetch(`/api/now/table/${FINDING_TABLE}/${sysId}?sysparm_display_value=all`, {
      method: "PATCH",
      headers: { ...getHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] updateFinding error:", err);
    throw err;
  }
}

export async function createFinding(data: Record<string, any>) {
  try {
    const res = await fetch(`/api/now/table/${FINDING_TABLE}?sysparm_display_value=all`, {
      method: "POST",
      headers: { ...getHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] createFinding error:", err);
    throw err;
  }
}

export async function createDocument(data: Record<string, any>) {
  try {
    const res = await fetch(`/api/now/table/${DOC_TABLE}?sysparm_display_value=all`, {
      method: "POST",
      headers: { ...getHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] createDocument error:", err);
    throw err;
  }
}

export async function updateDocument(sysId: string, data: Record<string, any>) {
  try {
    const res = await fetch(`/api/now/table/${DOC_TABLE}/${sysId}?sysparm_display_value=all`, {
      method: "PATCH",
      headers: { ...getHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result;
  } catch (err) {
    console.error("[STM] updateDocument error:", err);
    throw err;
  }
}

export async function fetchAllRequests() {
  try {
    const q = "ORDERBYDESCsys_created_on";
    const res = await fetch(
      `/api/now/table/${TABLE}?sysparm_display_value=all&sysparm_query=${encodeURIComponent(q)}`,
      { headers: getHeaders() }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()).result || [];
  } catch (err) {
    console.error("[STM] fetchAllRequests error:", err);
    return [];
  }
}

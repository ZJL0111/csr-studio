const data = {
    "notice": "虚构研究与模拟数据；不代表临床结论或真实企业项目",
    "project": {
        "projectId": "A01",
        "name": "A01 虚构研究",
        "description": "双组描述性应答率演示，不含真实患者数据"
    },
    "roles": [
        {
            "id": "writer",
            "label": "医学撰写者"
        },
        {
            "id": "source_owner",
            "label": "来源负责人（统计）"
        },
        {
            "id": "reviewer",
            "label": "专业审核者（模拟）"
        }
    ],
    "sources": [
        {
            "sourceId": "PROT",
            "type": "Protocol",
            "versionId": "PROT-v1",
            "projectId": "A01",
            "originalName": "A01_Protocol_v1.txt",
            "status": "confirmed",
            "text": "虚构的两组研究，演示第12周应答率描述。"
        },
        {
            "sourceId": "SAP",
            "type": "SAP",
            "versionId": "SAP-v1",
            "projectId": "A01",
            "originalName": "A01_SAP_v1.txt",
            "status": "confirmed",
            "text": "本演示使用全分析集（FAS），按第12周分组描述应答人数、分母与应答率，不进行显著性推断。"
        }
    ],
    "tfl": {
        "sourceId": "TFL-14.2.1",
        "projectId": "A01",
        "tableNo": "14.2.1",
        "title": "第12周应答率（FAS）",
        "versions": [
            {
                "versionId": "TFL-v1",
                "projectId": "A01",
                "originalName": "A01_TFL_14.2.1_v1.json",
                "previousVersionId": null,
                "initialStatus": "confirmed",
                "approvedBy": "source_owner",
                "changeReason": "初始确认版",
                "units": [
                    {
                        "unitId": "U-A-V1",
                        "versionId": "TFL-v1",
                        "stableKey": "14.2.1|FAS|Week12|A",
                        "tableNo": "14.2.1",
                        "population": "FAS",
                        "timepoint": "Week 12",
                        "arm": "A",
                        "armLabel": "试验组",
                        "n": 65,
                        "N": 100,
                        "pct": 65
                    },
                    {
                        "unitId": "U-B-V1",
                        "versionId": "TFL-v1",
                        "stableKey": "14.2.1|FAS|Week12|B",
                        "tableNo": "14.2.1",
                        "population": "FAS",
                        "timepoint": "Week 12",
                        "arm": "B",
                        "armLabel": "对照组",
                        "n": 48,
                        "N": 100,
                        "pct": 48
                    }
                ]
            },
            {
                "versionId": "TFL-v2",
                "projectId": "A01",
                "originalName": "A01_TFL_14.2.1_v2.json",
                "previousVersionId": "TFL-v1",
                "initialStatus": "not_imported",
                "approvedBy": null,
                "changeReason": "模拟统计团队更正试验组应答人数及应答率；不代表真实临床变化。",
                "units": [
                    {
                        "unitId": "U-A-V2",
                        "versionId": "TFL-v2",
                        "stableKey": "14.2.1|FAS|Week12|A",
                        "tableNo": "14.2.1",
                        "population": "FAS",
                        "timepoint": "Week 12",
                        "arm": "A",
                        "armLabel": "试验组",
                        "n": 62,
                        "N": 100,
                        "pct": 62
                    },
                    {
                        "unitId": "U-B-V2",
                        "versionId": "TFL-v2",
                        "stableKey": "14.2.1|FAS|Week12|B",
                        "tableNo": "14.2.1",
                        "population": "FAS",
                        "timepoint": "Week 12",
                        "arm": "B",
                        "armLabel": "对照组",
                        "n": 48,
                        "N": 100,
                        "pct": 48
                    }
                ]
            }
        ]
    },
    "sections": [
        {
            "sectionId": "METHOD",
            "title": "统计方法（只读示例）",
            "text": "本示例采用全分析集（FAS），按组描述第12周应答人数及应答率。",
            "sourceVersionIds": [
                "SAP-v1"
            ],
            "editable": false
        },
        {
            "sectionId": "EFF",
            "title": "11.4.1 应答率结果（模拟编号）",
            "ruleVersionId": "RULE-EFF-01-v1",
            "editable": true
        }
    ],
    "rule": {
        "ruleVersionId": "RULE-EFF-01-v1",
        "sectionId": "EFF",
        "population": "FAS",
        "timepoint": "Week 12",
        "tableNo": "14.2.1",
        "requiredKeys": [
            "14.2.1|FAS|Week12|A",
            "14.2.1|FAS|Week12|B"
        ],
        "constraints": [
            "两组数据齐全",
            "只描述确认的统计证据",
            "不推断显著性或疗效",
            "必须保留证据版本和专业审核"
        ],
        "template": "在全分析集（FAS）中，第12周试验组{A.n}/{A.N}例（{A.pct}%）达到应答，对照组{B.n}/{B.N}例（{B.pct}%）达到应答。"
    },
    "initialState": {
        "role": "writer",
        "activeSourceVersionId": "TFL-v1",
        "importedTflVersionIds": [
            "TFL-v1"
        ],
        "mappingStatus": "unconfirmed",
        "contentStatus": "empty",
        "qcStatus": "not_run",
        "generationStatus": "idle",
        "revisions": [],
        "reviews": [],
        "auditEvents": []
    },
    "expectedTexts": {
        "V1": "在全分析集（FAS）中，第12周试验组65/100例（65%）达到应答，对照组48/100例（48%）达到应答。",
        "V2": "在全分析集（FAS）中，第12周试验组62/100例（62%）达到应答，对照组48/100例（48%）达到应答。"
    },
    "expectedImpact": {
        "changedStableKeys": [
            "14.2.1|FAS|Week12|A"
        ],
        "unchangedStableKeys": [
            "14.2.1|FAS|Week12|B"
        ],
        "affectedSectionIds": [
            "EFF"
        ],
        "unaffectedSectionIds": [
            "METHOD"
        ]
    }
};
export { data };
export const [v1, v2] = data.tfl.versions, rule = data.rule;
const keys = rule.requiredKeys, time = () => new Date().toISOString();
export const ordered = (v) => keys.map((key) => v.units.find((u) => u.stableKey === key));
export function validate(v, prev) {
    if (v.projectId !== data.project.projectId ||
        v.versionId !== (prev ? "TFL-v2" : "TFL-v1") ||
        v.previousVersionId !== (prev?.versionId ?? null) ||
        prev?.versionId === v.versionId)
        return "项目、版本或前序不符";
    if (v.units.length !== 2 || new Set(v.units.map((u) => u.unitId)).size !== 2)
        return "必须包含两条独立证据";
    for (const [i, u] of ordered(v).entries()) {
        if (!u ||
            !u.unitId ||
            prev?.units.some((p) => p.unitId === u.unitId) ||
            u.arm !== ["A", "B"][i] ||
            u.versionId !== v.versionId ||
            u.tableNo !== rule.tableNo ||
            u.population !== rule.population ||
            u.timepoint !== rule.timepoint)
            return "证据键、组别、表号或口径错误";
        if (!Number.isInteger(u.n) ||
            !Number.isInteger(u.N) ||
            u.N <= 0 ||
            u.n < 0 ||
            u.n > u.N ||
            !Number.isFinite(u.pct) ||
            Math.round((1000 * u.n) / u.N) / 10 !== u.pct)
            return "人数或应答率不一致";
    }
    return "";
}
export function compare(old, next) {
    return old.units.map((u) => {
        const n = next.units.find((x) => x.stableKey === u.stableKey);
        const fields = ["n", "N", "pct"].filter((f) => n && n[f] !== u[f]);
        const status = !n ||
            u.tableNo !== n.tableNo ||
            u.population !== n.population ||
            u.timepoint !== n.timepoint
            ? "needs_check"
            : fields.length
                ? "changed"
                : "unchanged";
        return { u, n, fields, status };
    });
}
export function impact(ids, diff = compare(v1, v2)) {
    const links = diff.filter((d) => ids.includes(d.u.unitId));
    return !links.length
        ? "current"
        : links.some((d) => d.status === "needs_check")
            ? "needs_check"
            : links.some((d) => d.status === "changed")
                ? "outdated"
                : "needs_check";
}
export function renderDraft(units) {
    return rule.template.replace(/\{([AB])\.(n|N|pct)\}/g, (_, a, k) => String(units.find((u) => u.arm === a)[k]));
}
export const fingerprint = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619), 2166136261) >>> 0;
export function check(text, v, ids) {
    const issues = [];
    const t = text
        .replace(/\s/g, "")
        .replaceAll("（", "(")
        .replaceAll("）", ")")
        .replaceAll("，", ",")
        .replaceAll("。", ".");
    const m = t.match(/^在全分析集\(FAS\)中,第12周试验组(\d+)\/(\d+)例\((\d+(?:\.\d)?)%\)达到应答,对照组(\d+)\/(\d+)例\((\d+(?:\.\d)?)%\)达到应答\.$/);
    if (!m)
        return {
            status: "unsupported",
            issues: [
                {
                    field: "句式、口径或完整性",
                    expected: "FAS · 第12周 · 两组标准描述",
                    actual: "无法完整匹配",
                    source: v.versionId,
                },
            ],
        };
    ordered(v).forEach((u, i) => {
        if (ids[i] !== u.unitId || ids.length !== 2)
            issues.push({
                field: u.armLabel + "引用",
                expected: u.unitId,
                actual: ids.join(",") || "缺失",
                source: v.versionId,
            });
        ["n", "N", "pct"].forEach((k, j) => {
            const val = m[1 + 3 * i + j], suffix = j === 2 ? "%" : "";
            if (Number(val) !== u[k])
                issues.push({
                    field: u.armLabel + " · " + ["应答人数 n", "分母 N", "应答率 %"][j],
                    expected: u[k] + suffix,
                    actual: val + suffix,
                    source: u.unitId,
                });
        });
    });
    return { status: issues.length ? "fail" : "pass", issues };
}
export const initial = () => ({
    ...structuredClone(data.initialState),
    revisions: [],
    reviews: [],
    auditEvents: [],
    runs: [],
    mappings: [],
    checks: [],
    activeQC: "",
    suitability: "current",
    v2Status: "not_imported",
    fail: false,
    section: "",
    material: "",
});
export const current = (s) => s.revisions.at(-1);
export const source = (s) => s.activeSourceVersionId === v1.versionId ? v1 : v2;
export const cNeedsUpdate = (s) => !!current(s) && current(s).versionId !== s.activeSourceVersionId;
export function selectionError(s) {
    if (!s.material)
        return "尚未选择本次输入，请勾选结果表";
    if (s.material !== s.activeSourceVersionId)
        return "所选资料不提供当前两组结果，请改选 TFL 14.2.1";
    const v = source(s);
    return validate(v, v === v2 ? v1 : undefined);
}
export function validQC(s) {
    const c = current(s), q = s.checks.find((q) => q.qcId === s.activeQC);
    return !!(q &&
        !selectionError(s) &&
        c &&
        s.qcStatus === "pass" &&
        q.status === "pass" &&
        q.revisionId === c.revisionId &&
        q.text === c.text &&
        q.textFingerprint === fingerprint(c.text) &&
        q.versionId === s.activeSourceVersionId &&
        c.versionId === q.versionId &&
        s.suitability === "current" &&
        q.unitIds.join() === c.usedUnitIds.join() &&
        s.mappingStatus === "confirmed");
}
export function ready(s) {
    const r = s.reviews.at(-1);
    return (s.contentStatus === "approved" &&
        validQC(s) &&
        r?.decision === "approved" &&
        r.revisionId === current(s)?.revisionId &&
        r.qcId === s.activeQC);
}
export function guard(s, a) {
    const mode = s.contentStatus, old = ["outdated", "needs_check"].includes(s.suitability), v = source(s);
    if (["role", "reset", "fail", "section"].includes(a))
        return "";
    if (s.section !== "EFF")
        return "请选择可撰写的有效性结果章节";
    if (a === "export")
        return ready(s) ? "" : "仅可导出当前已批准且质控有效的章节";
    const role = ["import", "activate"].includes(a)
        ? "source_owner"
        : ["approve", "return"].includes(a)
            ? "reviewer"
            : "writer";
    if (s.role !== role)
        return "请切换为" + data.roles.find((x) => x.id === role).label;
    if (a === "import" || a === "activate")
        return s.v2Status !== (a === "import" ? "not_imported" : "pending")
            ? "版本状态不符"
            : validate(v2, v1);
    if (s.generationStatus === "running")
        return "生成中，请等待";
    if (a === "revise")
        return old && current(s) ? "" : "尚无需要修订的内容";
    if (old)
        return "来源已更新，需先创建修订";
    if (["approve", "return"].includes(a))
        return mode === "in_review" &&
            s.reviews.at(-1)?.decision === "pending" &&
            validQC(s)
            ? ""
            : "没有有效的待审核版本";
    if (["approved", "in_review"].includes(mode))
        return "内容已冻结";
    if (a === "select")
        return "";
    const inputError = selectionError(s);
    if (inputError)
        return inputError;
    if (a === "map")
        return s.mappingStatus === "confirmed"
            ? "已确认"
            : validate(v, v === v2 ? v1 : undefined);
    if (s.mappingStatus !== "confirmed" ||
        s.mappings.at(-1)?.versionId !== v.versionId)
        return "请先确认两组证据映射";
    if (a === "generate")
        return validate(v, v === v2 ? v1 : undefined);
    if (a === "edit")
        return ["draft", "returned"].includes(mode) ? "" : "请先生成草稿";
    if (a === "apply") {
        if (mode !== "draft" || !cNeedsUpdate(s))
            return "没有待应用的映射";
        return check(current(s).text, v, s.mappings.at(-1).unitIds).status ===
            "pass"
            ? ""
            : "请按 V2 核对并修正两组数值与句式，再确认人工关联";
    }
    if (cNeedsUpdate(s))
        return "新版尚未应用，正文仍引用 V1";
    if (mode !== "draft")
        return "请先生成或编辑草稿";
    if (a === "qc")
        return "";
    if (a === "submit")
        return validQC(s) ? "" : "请先通过当前正文的 QC";
    return "未知操作";
}
function audit(s, a, id, before = "", after = "") {
    s.auditEvents.push({
        eventId: "E" + (s.auditEvents.length + 1),
        actor: s.role,
        action: a,
        targetId: id,
        before,
        after,
        time: time(),
    });
}
function append(s) {
    const p = current(s);
    const c = {
        revisionId: "C" + (s.revisions.length + 1),
        parentId: p?.revisionId ?? null,
        sectionId: "EFF",
        createdAt: time(),
        ruleVersionId: rule.ruleVersionId,
        versionId: p?.versionId ?? s.activeSourceVersionId,
        text: p?.text || "",
        mappingId: p?.mappingId ?? "",
        usedUnitIds: [...(p?.usedUnitIds ?? [])],
        originRunId: p?.originRunId ?? "",
    };
    s.revisions.push(c);
    s.contentStatus = "draft";
    s.qcStatus = "not_run";
    s.activeQC = "";
    s.suitability =
        c.versionId === s.activeSourceVersionId ? "current" : "pending_application";
    return c;
}
function bind(s, c) {
    const m = s.mappings.at(-1);
    c.versionId = m.versionId;
    s.suitability = "current";
    c.mappingId = m.mappingId;
    c.usedUnitIds = [...m.unitIds];
}
export function act(s, a, value = "") {
    const why = guard(s, a);
    if (why)
        throw Error(why);
    const c = current(s), v = source(s), r = s.reviews.at(-1), m = s.mappings.at(-1), before = s.contentStatus;
    let target = c?.revisionId || v.versionId;
    switch (a) {
        case "section":
            if (!["EFF", "METHOD"].includes(value))
                throw Error("无效章节");
            s.section = value;
            return;
        case "select":
            if (!["", v.versionId, "SAP-v1", "PROT-v1"].includes(value))
                throw Error("无效资料");
            if (s.material === value)
                return;
            s.material = value;
            s.mappingStatus = "unconfirmed";
            s.qcStatus = "not_run";
            s.activeQC = "";
            target = value || "none";
            break;
        case "apply":
            bind(s, c);
            c.originRunId = "";
            s.qcStatus = "not_run";
            s.activeQC = "";
            break;
        case "reset":
            Object.assign(s, initial());
            return;
        case "role":
            if (!data.roles.some((x) => x.id === value))
                throw Error("无效角色");
            s.role = value;
            return;
        case "fail":
            s.fail = !s.fail;
            return;
        case "export":
            break;
        case "import":
            s.v2Status = "pending";
            s.importedTflVersionIds.push(v2.versionId);
            target = v2.versionId;
            break;
        case "activate":
            s.v2Status = "confirmed";
            s.activeSourceVersionId = v2.versionId;
            s.material = v2.versionId;
            target = v2.versionId;
            if (m)
                s.mappingStatus = "needs_reconfirm";
            if (c) {
                s.suitability = impact(c.usedUnitIds);
                s.qcStatus = "stale";
                s.activeQC = "";
            }
            if (r?.decision === "pending") {
                r.decision = "superseded";
                r.time = time();
                r.reason = "适用来源已更新";
            }
            if (s.generationStatus === "running")
                finish(s, s.runs.at(-1));
            s.generationStatus = "idle";
            break;
        case "revise":
            target = append(s).revisionId;
            break;
        case "map":
            target = "M" + (s.mappings.length + 1);
            s.mappings.push({
                mappingId: target,
                sectionId: "EFF",
                versionId: v.versionId,
                stableKeys: [...keys],
                unitIds: ordered(v).map((u) => u.unitId),
                ruleVersionId: rule.ruleVersionId,
                confirmedBy: s.role,
                status: "confirmed",
            });
            s.mappingStatus = "confirmed";
            // Confirm the plan only. Actual provenance moves at finish() or explicit manual apply.
            break;
        case "generate":
            target = "G" + (s.runs.length + 1);
            s.runs.push({
                runId: target,
                mappingId: m.mappingId,
                versionId: v.versionId,
                units: structuredClone(ordered(v)),
                frozenUnitIds: [...m.unitIds],
                ruleVersionId: rule.ruleVersionId,
                mode: "mock",
                status: "running",
                createdAt: time(),
            });
            s.generationStatus = "running";
            break;
        case "edit": {
            const d = before === "returned" ? append(s) : c;
            audit(s, a, d.revisionId, d.text, value);
            d.text = value;
            s.qcStatus = "not_run";
            s.activeQC = "";
            return;
        }
        case "qc": {
            const q = {
                qcId: "Q" + (s.checks.length + 1),
                revisionId: target,
                text: c.text,
                textFingerprint: fingerprint(c.text),
                versionId: v.versionId,
                unitIds: [...c.usedUnitIds],
                ...check(c.text, v, c.usedUnitIds),
            };
            s.checks.push(q);
            s.activeQC = q.qcId;
            s.qcStatus = q.status;
            target = q.qcId;
            break;
        }
        case "submit":
            s.contentStatus = "in_review";
            s.reviews.push({
                reviewId: "RV" + (s.reviews.length + 1),
                revisionId: target,
                qcId: s.activeQC,
                decision: "pending",
                reviewer: "",
                reason: "",
                time: time(),
                submittedAt: time(),
            });
            break;
        case "approve":
        case "return":
            if (a === "return" && !value.trim())
                throw Error("退回必须填写意见");
            s.contentStatus = a === "approve" ? "approved" : "returned";
            Object.assign(r, {
                decision: s.contentStatus,
                reviewer: s.role,
                time: time(),
                reason: value.trim(),
            });
            break;
    }
    audit(s, a, target, before, s.contentStatus);
}
export function finish(s, run) {
    if (run !== s.runs.at(-1) || run.status !== "running")
        return;
    if (run.versionId !== s.activeSourceVersionId ||
        run.mappingId !== s.mappings.at(-1)?.mappingId ||
        s.fail) {
        run.error = s.fail ? "模拟生成失败，原稿已保留" : "来源已更新，丢弃旧任务";
        s.fail = false;
        run.status = s.generationStatus = "failed";
        audit(s, "failed", run.runId, "", run.error);
        return;
    }
    const c = s.contentStatus === "draft" ? current(s) : append(s);
    bind(s, c);
    const old = c.text;
    c.text = renderDraft(run.units);
    c.originRunId = run.runId;
    s.qcStatus = "not_run";
    s.activeQC = "";
    run.outputRevisionId = c.revisionId;
    run.status = s.generationStatus = "succeeded";
    audit(s, "render", c.revisionId, old, c.text);
}
export function output(s) {
    act(s, "export");
    const c = current(s);
    return {
        txt: [
            data.notice,
            "A01 · " + data.sections[1].title,
            c.revisionId + " · " + c.versionId + " · " + c.usedUnitIds.join(" / "),
            c.text,
            "仅模拟章节，不用于申报",
        ].join("\n"),
        json: JSON.stringify({
            notice: data.notice,
            project: data.project,
            versions: data.tfl.versions
                .filter((v) => s.importedTflVersionIds.includes(v.versionId))
                .map((v) => ({
                ...v,
                status: v === v1 ? "confirmed" : s.v2Status,
                approvedBy: v.approvedBy ||
                    (s.v2Status === "confirmed" ? "source_owner" : null),
            })),
            rule,
            currentReady: true,
            ...s,
        }, null, 2),
    };
}
const esc = (x) => String(x ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const labels = {
    empty: "尚无草稿",
    draft: "草稿",
    in_review: "◷ 审核中",
    approved: "✓ 已批准",
    returned: "↩ 已退回",
    pending: "◷ 待审核",
    superseded: "⊘ 来源更新，任务终止",
    not_run: "待质控",
    pass: "✓ QC 通过",
    fail: "! QC 失败",
    unsupported: "! 不支持",
    stale: "! QC 已失效",
    running: "生成中",
    succeeded: "生成成功",
    failed: "生成失败",
};
export function mount(root, preview = false) {
    const s = initial();
    let tab = "e", drawer = "", row = "", msg = "", opinion = "";
    function dispatch(a, val = "") {
        try {
            msg = "";
            if (a === "txt" || a === "json") {
                const result = output(s);
                const link = document.createElement("a");
                link.href = URL.createObjectURL(new Blob([result[a]], {
                    type: a === "txt" ? "text/plain;charset=utf-8" : "application/json",
                }));
                link.download = "A01-" + current(s).revisionId + "." + a;
                link.click();
                setTimeout(() => URL.revokeObjectURL(link.href), 3000);
                msg = "已准备 " + link.download;
                return;
            }
            act(s, a, val);
            if (a === "generate") {
                const r = s.runs.at(-1);
                const done = () => {
                    finish(s, r);
                    if (!preview && r === s.runs.at(-1))
                        paint();
                };
                if (preview)
                    done();
                else
                    setTimeout(done, 750);
            }
            if (a === "select")
                tab = "e";
            if (a === "qc")
                tab = "q";
            if (["submit", "approve", "return"].includes(a)) {
                tab = "r";
                opinion = "";
            }
            if (["revise", "map", "generate", "activate", "reset"].includes(a)) {
                tab = "e";
            }
            if (a === "import")
                drawer = "diff";
            if (a === "role" || a === "select")
                editing = false;
            if (a === "role") {
                tab = val === "reviewer" ? "r" : "e";
                drawer = "";
                row = "";
                opinion = "";
            }
            if (a === "activate" || a === "reset") {
                drawer = "";
                opinion = "";
            }
        }
        catch (e) {
            msg = e.message;
        }
    }
    const icons = {
        doc: "M5 2h9l5 5v15H5z M14 2v6h5M9 12h6M9 16h5",
        table: "M3 4h18v16H3zM3 10h18M3 15h18M10 10v10",
        book: "M12 6Q8 3 2 5v15q5-2 10 1 5-3 10-1V5q-6-2-10 1v15",
        check: "M4 12l5 5 11-11",
        lock: "M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3",
        link: "M10 14l4-4M9 7l3-3a5 5 0 0 1 7 7l-3 3M15 17l-3 3a5 5 0 0 1-7-7l3-3",
        person: "M4 21a8 8 0 0 1 16 0M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
        spark: "M10 4Q11 13 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4M19 2v6m-3-3h6",
        reset: "M4 11a8 8 0 1 1 1 6M4 4v7h7",
        edit: "M3 17L17 3l4 4-14 14H3zM14 6l4 4",
    };
    const icon = (k) => `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`;
    const sample = root.dataset.view;
    if (preview) {
        dispatch("section", "EFF");
        dispatch("select", v1.versionId);
        if (sample !== "choose") {
            dispatch("map");
            dispatch("generate");
            if (sample === "error" || sample === "qcview")
                dispatch("edit", data.expectedTexts.V1.replaceAll("65", "66"));
            dispatch("qc");
            if (sample !== "error" && sample !== "qcview")
                tab = "e";
            if (sample === "rev") {
                dispatch("submit");
                dispatch("role", "reviewer");
                dispatch("approve");
                dispatch("role", "source_owner");
                dispatch("import");
                dispatch("activate");
                dispatch("role", "writer");
                dispatch("revise");
                dispatch("map");
            }
        }
    }
    const b = (a, t, cls = "", reason = guard(s, a)) => `<button data-a="${a}" class="${cls}" ${reason ? 'disabled title="' + esc(reason) + '"' : ""}>${t}</button>`;
    const ui = (a, t, cls = "") => b(a, t, cls, "");
    const table = (v) => `<small>${v.originalName} · ${v === v1 || s.v2Status === "confirmed" ? "✓ 已确认 · 来源负责人（统计）" : "◷ 待确认"}</small>
 <div class="scroll"><table><thead><tr><th>组别 / FAS</th><th>第12周 n/N</th><th>应答率</th></tr></thead><tbody>${ordered(v)
        .filter(Boolean)
        .map((u) => `<tr class="${row === u.unitId ? "lit" : ""}"><td>${u.armLabel}<small>${u.unitId}</small></td><td>${u.n}/${u.N}</td><td><b>${u.pct}%</b></td></tr>`)
        .join("")}</tbody></table></div>`;
    const refs = (ids) => ids
        .map((id) => ui("ref:" + id, icon("link") +
        "表 14.2.1 · " +
        id.slice(-2) +
        " · " +
        (id.startsWith("U-A-") ? "试验组" : "对照组"), "ref"))
        .join("");
    const roles = data.roles;
    let editing = false;
    function paint() {
        const c = current(s), v = source(s), ver = v === v1 ? "V1" : "V2", r = s.reviews.at(-1), q = s.checks.at(-1), run = s.runs.at(-1), old = ["outdated", "needs_check"].includes(s.suitability), mapped = s.mappingStatus === "confirmed", busy = s.generationStatus === "running", pending = s.v2Status === "pending", ok = ready(s), waiting = s.suitability === "pending_application", sel = s.material === v.versionId, eff = s.section === "EFF", method = s.section === "METHOD", mode = s.contentStatus, writer = s.role === "writer", stats = s.role === "source_owner", review = mode === "in_review" && !old;
        const status = (key) => `<span class="tag ${key}">${labels[key]}</span>`;
        const line = ordered(v)
            .filter(Boolean)
            .map((u) => `<tr><td>${u.armLabel}</td><td>${u.n} / ${u.N}</td><td><strong>${u.pct}%</strong></td></tr>`)
            .join("");
        const diff = `<h3>表 14.2.1 · 第12周应答率</h3><p>${v2.changeReason}</p><table><tr><th>全分析集</th><th>原表 V1</th><th>更正 V2</th></tr>${compare(v1, v2)
            .map(({ u, n, status }) => `<tr><td>${u.armLabel}<small>${status === "changed" ? "人数、应答率变更" : "未变"}</small></td><td>${u.n}/${u.N} · ${u.pct}%</td><td class="${status === "changed" ? "warn" : ""}">${n.n}/${n.N} · ${n.pct}%</td></tr>`)
            .join("")}</table>
<h4>${pending ? "预计影响 · V1 仍适用" : "变更影响 · V2 已生效"}</h4>
<p>${s.revisions
            .filter((x) => impact(x.usedUnitIds) !== "current")
            .map((x) => "△ 11.4.1 应答率结果 · " + x.revisionId + " 使用 V1，保留原记录")
            .join("<br>") || "没有引用 V1 的正文"}</p><p>✓ 统计方法引用 SAP-v1，不受影响。</p>${pending ? b("activate", "确认 V2 生效", "primary") + guard(s, "activate") : old ? "下一步由医学撰写者创建修订。" : ok ? "当前修订已完成复审。" : "请按 V2 确认来源、更新并复审。"}`;
        const canChoose = !old && writer && ["empty", "draft", "returned"].includes(mode) && !busy;
        const choose = (id, label) => `<label class="choice"><input type="checkbox" data-src="${id}" ${s.material === id ? "checked" : ""} ${canChoose ? "" : "disabled"}/>${label}</label>`;
        const evidence = `<div class="between"><b>${waiting || old ? "计划来源" : "本次输入"}</b>${mapped ? '<span class="good">✓ 映射已确认</span>' : old ? "需重新确认" : "R02"}</div>
${choose(v.versionId, icon("table") + "TFL 14.2.1　" + ver)}
<div class="between meta">第12周应答率 · FAS ${ui(v.versionId, "查看原表", "inline")}</div>
<table><thead><tr><th>组别</th><th>应答 n/N</th><th>应答率</th></tr></thead><tbody>${line}</tbody></table>
${canChoose && !mapped ? choose("SAP-v1", "SAP-v1 · 分析口径参考") + (!sel ? '<p class="warn">' + selectionError(s) + "</p>" : "") : ""}
<div class="rule"><b>章节规则</b><p>全分析集（FAS） · 第 12 周<br>两组结果齐全，仅描述统计事实。</p>
<details><summary>${rule.ruleVersionId}</summary>${ordered(v)
            .filter(Boolean)
            .map((u) => `<p>${u.unitId}<small>${u.stableKey}</small></p>`)
            .join("")}${rule.template}</details></div>`;
        const quality = `<h4>定量事实校验　${status(s.qcStatus)}</h4>${s.activeQC ? `<small>${q.qcId} · ${q.revisionId} · ${q.versionId}</small>${q.status === "unsupported" ? "<p>当前演示仅校验标准句式，请恢复格式或人工核对；本 Demo 不允许自动通过。</p>" : ""}${q.issues.map((i) => `<p class="issue"><b>${i.field}</b><br>正文 ${i.actual}　/　来源应为 ${i.expected}<br>${i.source.startsWith("U-") ? refs([i.source]) : i.source}</p>`).join("") || "<p>✓ FAS 与第12周口径<br>✓ 两组人数、分母、应答率<br>✓ 两条引用与当前表一致</p>"}` : "<p>编辑或更换来源后，请重新运行 QC。</p>"}<p>仅支持标准句式。专业判断由审核者负责。</p>${ui("tab:e", "查看证据与模板")}`;
        // The review evidence is bound to the submitted revision and QC, not the latest source.
        const submitted = r && c && r.revisionId === c.revisionId ? c : undefined;
        const reviewQC = submitted && r ? s.checks.find(x => x.qcId === r.qcId && x.revisionId === submitted.revisionId) : undefined;
        const reviewSource = submitted?.versionId === v1.versionId ? v1 : v2;
        const parent = submitted && s.revisions.find(x => x.revisionId === submitted.parentId);
        const parentSource = parent?.versionId === v1.versionId ? v1 : v2;
        const reviewBasis = submitted && r ? `<div class="review-basis" data-revision="${submitted.revisionId}" data-source="${submitted.versionId}">
      <div class="basis-head"><small>审核对象 · 固定版本</small><b>${submitted.revisionId} / ${r.reviewId}</b><span>${old ? "来源已过期 · 历史记录" : labels[r.decision]}</span></div>
      <section><h4>01 实际证据</h4><small>${reviewSource.versionId} · 表 14.2.1 · 已确认记录</small><table><thead><tr><th>FAS / 第12周</th><th>n/N</th><th>应答率</th></tr></thead><tbody>${ordered(reviewSource).map(u => `<tr><td>${u.armLabel}</td><td>${u.n}/${u.N}</td><td><b>${u.pct}%</b></td></tr>`).join("")}</tbody></table><div class="row">${refs(submitted.usedUnitIds)}</div></section>
      <section><h4>02 研究与统计口径</h4><p>${esc(data.sources[1].text)}</p><div class="row">${ui("PROT-v1", "查看 Protocol", "ref")}${ui("SAP-v1", "查看 SAP", "ref")}</div><small>人工核查：措辞是否准确、完整且未超出证据；企业 SOP 由真实项目定义。</small></section>
      <section><h4>03 本次提交的 QC</h4>${reviewQC ? `<b class="${reviewQC.status === "pass" ? "good" : "warn"}">${labels[reviewQC.status]}</b><small>${reviewQC.qcId} · ${reviewQC.revisionId} · ${reviewQC.versionId}</small><p>检查标准句式、两组 n/N、应答率、引用及口径。${old ? "该结果仅为历史记录，不能放行当前交付。" : "不替代专业判断。"}</p>` : '<p class="warn">未找到绑定 QC。</p>'}</section>
      <section><h4>04 变更对照</h4>${parent ? `<small>${parent.revisionId} → ${submitted.revisionId} · ${parent.versionId} → ${submitted.versionId}</small>${parent.versionId !== submitted.versionId ? `<table><thead><tr><th>组别</th><th>上一稿来源</th><th>本稿来源</th></tr></thead><tbody>${compare(parentSource, reviewSource).map(({ u, n, status }) => `<tr><td>${u.armLabel}</td><td>${u.n}/${u.N} · ${u.pct}%</td><td class="${status === "changed" ? "warn" : ""}">${n.n}/${n.N} · ${n.pct}%</td></tr>`).join("")}</tbody></table>` : '<p>来源版本不变，请对照正文修改。</p>'}<details><summary>查看上一稿全文</summary><p>${esc(parent.text)}</p></details>` : '<p>首次提交，无上一稿。</p>'}</section>
      </div>` : '<p class="meta">尚无当前稿的审核任务。提交后可核对冻结稿及其证据。</p>';
        const statsBasis = `<div class="role-focus"><b>来源管理</b><p>核对当前确认表及 SAP 口径；更正表确认后才触发正文复核。</p><small>当前适用：${v.versionId} · ${pending ? "V2 待确认" : s.v2Status === "confirmed" ? "V2 已确认" : "尚无更正表"}</small>${s.v2Status !== "not_imported" ? ui("diff", "查看差异与影响", "ref") : ""}</div>`;
        const history = `<h4>专业审核</h4>${review ? `<p>核对 ${c.revisionId} 的引用、措辞及适用性后作出决定。</p><textarea id="reason" placeholder="审核意见（退回必填）" ${s.role !== "reviewer" ? "disabled" : ""}>${esc(opinion)}</textarea><div class="row">${b("return", "退回")}${b("approve", "批准", "primary")}</div><small>${guard(s, "approve")}</small>` : ""}
 ${[...s.reviews]
            .reverse()
            .map((x) => {
            const h = s.revisions.find((y) => y.revisionId === x.revisionId);
            return `<details ${x.decision === "pending" ? "" : "open"}><summary>${x.reviewId} · ${x.revisionId}　${labels[x.decision]}</summary><small>${x.qcId} · ${h.versionId} · ${h.mappingId} · ${h.originRunId || "人工"}<br>${x.reviewer ? "专业审核者 · " : ""}${new Date(x.time).toLocaleString("zh-CN")}</small><p>${esc(x.reason)}</p>${esc(h.text)}<p>${refs(h.usedUnitIds)}</p></details>`;
        })
            .join("") || "<p>尚无审核记录。提交后将冻结当前稿件。</p>"}
 <details><summary>生成与操作记录</summary>${s.runs.map((g) => `<p>${g.runId} · ${g.mappingId} · ${labels[g.status]} · ${g.outputRevisionId || g.error || ""}<small>${g.frozenUnitIds.join(" / ")}</small></p>`).join("")}${s.auditEvents.map((e) => `<small>${e.time.slice(11, 19)} UTC · ${e.actor} · ${e.action} · ${e.targetId}</small>`).join("")}</details>`;
        const inp = root.querySelector("#text"), pos = inp && document.activeElement === inp
            ? [inp.selectionStart, inp.selectionEnd]
            : null;
        const who = review
            ? "reviewer"
            : ok && v === v1
                ? "source_owner"
                : "writer";
        const switcher = eff && who !== s.role && !(ok && v === v2) && !stats
            ? ui("as:" + who, "切换为" + roles.find((x) => x.id === who).label, "primary")
            : "";
        const gen = busy
            ? "正在生成…"
            : s.generationStatus === "failed"
                ? "重试生成"
                : waiting
                    ? "根据 V2 更新草稿"
                    : c
                        ? "重新生成"
                        : "生成草稿";
        const change = `<div class="alert between"><span>${pending ? "◷ V2 待确认 · V1 仍适用" : old ? "△ V2 已生效 · 原稿需复核" : waiting ? "△ V2 待应用 · 正文仍引用 V1" : "V2 已生效"}　${ui("diff", "查看变更", "inline")}</span>${pending && stats ? b("activate", "确认 V2 生效", "primary") : ""}</div>`;
        const actions = () => {
            if (!eff)
                return "";
            if (stats && s.v2Status === "not_imported")
                return b("import", "导入 V2", "primary");
            if (stats && pending)
                return "";
            if (stats && who !== s.role && !ok)
                return ui("as:" + who, "切换为" + roles.find((x) => x.id === who).label, "primary");
            if (switcher)
                return switcher;
            if (old)
                return b("revise", "创建修订", "primary");
            if (review)
                return tab === "r" ? "" : ui("tab:r", "查看审核任务", "primary");
            if (ok)
                return "";
            if (busy)
                return b("generate", gen);
            if (!mapped)
                return b("map", "确认映射", "primary");
            if (mode === "returned")
                return editing
                    ? "<small>修改后可重新质控</small>"
                    : ui("editmode", "按意见修改", "primary");
            if (!c)
                return b("generate", icon("spark") + gen, "primary");
            if (waiting) {
                const manual = editing || !guard(s, "apply");
                return ((manual
                    ? b("apply", "确认人工关联 V2", "primary", writer ? "" : "需要撰写者")
                    : "") + b("generate", gen, manual ? "" : "primary"));
            }
            return (b("generate", gen, s.generationStatus === "failed" ? "primary" : "") +
                (s.qcStatus === "pass"
                    ? b("submit", "提交审核", "primary")
                    : b("qc", "运行 QC", s.generationStatus === "failed" ? "" : "primary")));
        };
        const next = stats && s.v2Status === "not_imported"
            ? "统计方提供了一份模拟更正表。"
            : pending && stats
                ? "核对变更，确认后才切换适用表。"
                : old
                    ? "撰写者需要为更正表单独创建修订。"
                    : review
                        ? "交由专业审核者复核冻结稿，撰写者不能自行批准。"
                        : ok
                            ? v === v1
                                ? "V1 已批准。交给统计方演示更正表的导入与确认。"
                                : "复审通过，可导出当前章节和来源记录。"
                            : !mapped
                                ? selectionError(s) || "确认两组数据与目标章节一致。"
                                : !c
                                    ? "按已确认的映射生成候选段落。"
                                    : waiting
                                        ? editing
                                            ? "核对两组数值后，点击「确认人工关联 V2」。"
                                            : "可用 V2 重新生成，或编辑正文后显式关联。"
                                        : mode === "returned"
                                            ? "请先按意见编辑，再重新质控。"
                                            : s.qcStatus === "pass"
                                                ? "提交将冻结此稿及本次 QC。"
                                                : s.qcStatus === "fail" ||
                                                    s.qcStatus === "unsupported"
                                                    ? "提交已拦截。请按 QC 提示编辑正文，再次校验。"
                                                    : v === v1
                                                        ? "可将两处 65 改为 66，检查 QC 如何拦截。"
                                                        : "请核对新版数值和引用后运行 QC。";
        const chapter = `<div class="dochead between"><b>11.4.1　应答率结果</b>${c ? status(mode) : "<small>有效性结果</small>"}</div>`;
        const mini = `<div class="mapping"><small>目标章节</small><b>11.4.1　应答率结果</b><i></i><small>推荐定量证据 · 两组必需</small><b>表 14.2.1　/　${ver}　·　FAS　第12周</b>${sel
            ? "<p>" +
                ordered(v)
                    .filter(Boolean)
                    .map((u) => u.armLabel + "　" + u.n + "/" + u.N + "（" + u.pct + "%）")
                    .join("<br>") +
                "</p>"
            : "<p>请在「证据与规则」选择本次输入。</p>"}</div>`;
        const rich = (val) => esc(val).replace(/(\d+\/\d+例（[\d.]+%）)/g, "<mark>$1</mark>");
        const actual = c
            ? `<div class="actual"><small>正文实际引用　/　${c.versionId.toUpperCase()}　·　${c.mappingId}</small><div class="row">${refs(c.usedUnitIds)}</div></div>`
            : "";
        const paragraph = c
            ? `${chapter}<div class="between"><small>${c.revisionId}${c.parentId ? "　基于 " + c.parentId : ""}　·　模拟章节</small>${!guard(s, "edit") ? ui("editmode", editing ? "完成编辑" : icon("edit") + "编辑正文", "inline") : ""}</div>
${editing && !guard(s, "edit") ? `<textarea aria-label="结果正文" id="text">${esc(c.text)}</textarea>` : `<p class="prose">${rich(c.text) || "请编辑正文"}</p>`}
${actual}
${waiting ? '<div class="warning">△ 新版尚未应用。计划取自 V2，当前引用仍为 V1。<br>试验组 65/100（65%） → 62/100（62%）</div>' : ""}
${old ? '<p class="warning">' + (mode === "approved" ? "历史已批准" : mode === "in_review" ? "原审核已终止" : "原稿已过期") + " · 不能按旧来源交付。</p>" : ""}
${r?.decision === "returned" ? '<p class="issue">退回意见　' + esc(r.reason) + "</p>" : ""}
${c.parentId ? "<details><summary>对照上一稿 " + c.parentId + "</summary>" + esc(s.revisions.find((x) => x.revisionId === c.parentId)?.text) + "</details>" : ""}`
            : mini;
        const file = data.sources.find((d) => d.versionId === drawer);
        const side = `<aside class="side"><details open><summary>报告章节</summary>${ui("method", icon("doc") + "<span>统计方法</span>" + icon("lock"), "item " + (method ? "selected" : ""))}${ui("eff", icon("doc") + "<span>11.4.1 应答率结果</span>", "item " + (eff ? "selected" : ""))}</details>
<details open><summary>项目资料</summary>${data.sources.map((d) => ui(d.versionId, icon("doc") + d.type + "<small>V1</small>", "item")).join("")}${ui(v.versionId, icon("table") + "TFL 14.2.1<small>" + ver + "</small>", "item")}<small class="good">✓ 以上资料已确认</small></details></aside>`;
        const paper = `<article><div class="paper">${!s.section ? `<h3>选择要撰写的章节</h3><p>从报告章节中选择「11.4.1 应答率结果」，再勾选统计表。也可直接载入推荐组合。</p>${ui("quick", "开始演示", "primary")}<small>以撰写者身份预选章节和推荐表，映射由你确认。</small>` : method ? " <h3>统计方法 · 只读</h3><p>" + data.sections[0].text + "</p>" + ui("SAP-v1", "查看 SAP-v1", "ref") : paragraph}</div>
${eff && s.role === "reviewer" ? `<div class="review-context"><h3>审核依据</h3>${reviewBasis}</div>` : ""}
${eff ? `<div class="workline"><div class="between">${c ? status(s.qcStatus) : "<b>章节映射</b>"}<div class="row">${actions()}</div></div><small>${next}</small></div>` : ""}
${s.generationStatus === "failed" && eff ? '<p class="issue">' + run.error + "，可重试。</p>" : ""}
${eff && ok ? '<div class="row">' + b("txt", "导出 TXT", "", guard(s, "export")) + b("json", "来源记录 JSON", "", guard(s, "export")) + "</div>" : ""}</article>`;
        const panel = `<aside class="panel">${eff ? `<div class="tabs">${["证据与规则", "QC", "审核与历史"].map((t, i) => ui("tab:" + "eqr"[i], t, tab === "eqr"[i] ? "on" : "")).join("")}</div>${tab === "e" ? (stats ? statsBasis : "") + evidence : tab === "q" ? quality : history}` : method ? "<h4>统计分析计划 · SAP-v1</h4><p>" + data.sources[1].text + "</p><small>本节只读，不引用 TFL。来源更正不影响本节。</small>" : "<h4>资料使用范围</h4><p>Protocol 提供研究设计，SAP 确定分析口径。结果段落只从已确认的 TFL 取数。</p>"}</aside>`;
        const top = `<div class="top between"><div class="row">${icon("book")}<b>A01</b><small>/</small>临床研究报告 <small> / </small>章节工作台</div><div class="row"><span class="${ok ? "good" : "meta"}">${ok ? "✓ 结果章节可交付" : "○ 暂不可交付"}</span>${icon("person")}<select aria-label="模拟角色">${roles.map((x) => `<option value="${x.id}" ${x.id === s.role ? "selected" : ""}>${x.label}</option>`).join("")}</select>${!preview ? ui("settings", "演示设置") + ui("reset", icon("reset") + "重置") : ""}</div></div>`;
        const accent = `<div class="footline">${icon("spark")} 模拟 AI　·　按结构化事实渲染　 /　 本地规则校验</div>`;
        root.innerHTML =
            preview && sample === "error"
                ? quality
                : preview && sample === "choose"
                    ? evidence
                    : preview && sample === "rev"
                        ? paper
                        : preview && sample === "nav"
                            ? side
                            : `${top}
${eff && s.v2Status !== "not_imported" ? change : ""}<div role="alert">${esc(msg)}</div>
<div class="workspace">${side}${paper}${panel}</div>${accent}
 ${drawer ? `<dialog class="drawer"><div class="between"><b>A01　/　${drawer === "settings" ? "演示设置" : drawer === "diff" ? "来源变更" : drawer}</b>${ui("close", "关闭 ×")}</div>${drawer === "settings" ? `<p>切换角色仅模拟协作，不提供身份验证。刷新或重置将清除记录。</p>${ui("fail", (s.fail ? "✓ 已开启" : "开启") + " · 模拟生成失败（一次）")}` : drawer === "diff" ? diff : file ? `<h3>${file.type}</h3><small>${file.originalName}</small><p>${file.text}</p>` : `<h3>表 14.2.1 · 第12周应答率（FAS）</h3>${table(drawer === v1.versionId ? v1 : v2)}`}</dialog>` : ""}`;
        const dlg = root.querySelector("dialog");
        if (dlg) {
            dlg.showModal();
            dlg.oncancel = () => {
                drawer = "";
                row = "";
            };
        }
        if (pos) {
            const t = root.querySelector("#text");
            t?.focus({ preventScroll: true });
            t?.setSelectionRange(pos[0], pos[1]);
        }
    }
    paint();
    if (preview)
        return;
    root.onchange = (e) => {
        const t = e.target;
        if (t.dataset.src) {
            dispatch("select", t.checked ? t.dataset.src : "");
            paint();
            return;
        }
        if (t.tagName === "SELECT") {
            dispatch("role", t.value);
            paint();
        }
    };
    root.oninput = (e) => {
        if (e.isComposing)
            return;
        const t = e.target;
        if (t.id === "reason")
            opinion = t.value;
        if (t.id === "text") {
            dispatch("edit", t.value);
            paint();
        }
    };
    root.onclick = (e) => {
        const a = e.target.closest("button")?.dataset.a;
        if (!a)
            return;
        msg = "";
        if (a.startsWith("tab:"))
            tab = a.slice(4);
        else if (a.startsWith("as:"))
            dispatch("role", a.slice(3));
        else if (a === "quick") {
            dispatch("role", "writer");
            dispatch("section", "EFF");
            dispatch("select", source(s).versionId);
            tab = "e";
        }
        else if (a === "editmode")
            editing = !editing;
        else if (a === "method" || a === "eff") {
            dispatch("section", a === "eff" ? "EFF" : "METHOD");
            tab = s.role === "reviewer" && a === "eff" ? "r" : "e";
            editing = false;
        }
        else if (a === "close") {
            drawer = "";
            row = "";
        }
        else if (a.startsWith("ref:")) {
            row = a.slice(4);
            drawer = row.endsWith("V1") ? "TFL-v1" : "TFL-v2";
        }
        else if (["diff", "settings", "PROT-v1", "SAP-v1", "TFL-v1", "TFL-v2"].includes(a))
            drawer = a;
        else {
            dispatch(a, opinion);
            if (!msg)
                editing = false;
        }
        if (["as:reviewer", "as:writer", "as:source_owner"].includes(a))
            editing = false;
        paint();
    };
}
const zoom = document.querySelector("#zoom");
document.querySelectorAll("[data-expand]").forEach((b) => b.addEventListener("click", () => {
    const chart = b.closest("figure").cloneNode(true);
    chart.querySelector("button").remove();
    zoom.querySelector(".canvas").replaceChildren(chart);
    zoom.showModal();
    zoom.onclose = () => zoom.querySelector(".canvas").replaceChildren();
}));
zoom
    .querySelector("button")
    .addEventListener("click", () => zoom.close());
document
    .querySelectorAll(".app")
    .forEach((el) => mount(el, el.hasAttribute("inert")));

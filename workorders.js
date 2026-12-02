"use strict";
// These records and product names belong to the fictional Daydesk company.
const row=(items,key)=>({kind:"row",items,key});
const pair=(items,key)=>({kind:"pair",items,key});
const sequence=(items,key)=>({kind:"sequence",items,key});
const form=(fields)=>({kind:"form",fields});
const number=(label,key,unit)=>({kind:"number",label,key,unit});
const bench=(settings,results,required)=>({kind:"bench",settings,results,required});
const t=(title,lesson,example,job,source,lines,control,hint,receipt,frames)=>({title,lesson,example,job,source,lines,control,hint,receipt,frames:frames.split(" | ")});
const workorders=[
{app:"Asset register",icon:"devices",name:"Find Alex’s laptop",color:"#a4d6ff",summary:"Match the person to the device and give its owner a usable record.",tasks:[
t("Open the right device","An endpoint is a device that takes part in the company’s computing environment. A laptop, a managed phone and a server can all be endpoints. A device name can change; an asset tag is the company’s permanent label.","If two people use identical laptops, the tag on the underside tells you which one is on your desk.","Use the help ticket and select the matching inventory row.","Help ticket HD-18",["Alex · Customer Services · company laptop","Underside label: LT-204 · desk location can change"],
row(["LT-240 · Alex · loan laptop returned last week","LT-204 · Alex · current work laptop","PH-204 · Alex · managed phone"],1),"Match the full tag in the ticket, including the letter prefix.","Opened LT-204. You matched the actual device and avoided changing a returned loan laptop.","Read asset label | Find LT-204 | Open device record"),
t("Route the maintenance ticket","The person using a device and the team responsible for maintaining it can be different. A useful inventory names both so an update or alert reaches someone who can act.","A driver uses the delivery van; the fleet workshop services it.","Fill in the two ownership fields from the asset card.","Inventory card LT-204",["Assigned user: Alex · Customer Services","Maintainer: Workplace IT · application owner: Customer Apps"],
form([["Assigned user",["Workplace IT","Alex","Customer Apps"],1],["Maintenance team",["Customer Apps","Visitor Services","Workplace IT"],2]]),"Use Assigned user for the person and Maintainer for the team.","HD-18 now routes device maintenance to Workplace IT. Customer Apps can assist with application tests.","Read owner fields | Separate the roles | Route work to IT"),
t("Keep the working tools","A device baseline is the approved list of settings and tools for a job. Knowing what Alex needs helps you protect the laptop while keeping it useful.","Removing an unfamiliar meeting app could stop a customer call. Check its job purpose first.","Pin the two applications that the role card requires for Alex’s customer shift.","Customer Services role card",["Customer Desk opens assigned customer records.","MeetRoom handles customer calls. Lab Painter belongs to the design team."],
pair(["MeetRoom · customer calls","Lab Painter · design studio","Customer Desk · assigned records"],[0,2]),"Find one application for calls and one for customer records.","Both required tools are in the job profile. You now have a reference for later hardening and testing.","Read role card | Match daily tasks | Save required tools")
]},
{app:"Protection health",icon:"pulse",name:"Check the protection layers",color:"#94e5c6",summary:"Tell a running security tool from a healthy, reporting one.",tasks:[
t("Read the health panel","Antivirus checks files and behaviour for signs of harmful software. Its recognition data needs updating. A green ‘running’ light tells you the program is on; freshness is a separate check.","A smoke detector can have power and still have an overdue inspection.","Select the control outside this company’s stated health target.","Health snapshot · 09:00",["Antivirus engine: running · firewall: enabled","Recognition data: 6 days old · policy maximum: 2 days"],
row(["Firewall · enabled","Recognition data · 6 days old","Antivirus engine · running"],1),"Compare the age of the recognition data with the maximum in the policy.","The recognition data exceeds the local age target. The running engine still needs maintenance.","Engine active | Read data age | Flag overdue data"),
t("Refresh and check in","A management server can ask a device to update. A sent request shows the job was queued. A later device receipt shows what actually happened.","A parcel dispatch message and a delivery receipt answer different questions.","Run each stage in order and inspect the device receipt after the refresh.","Maintenance permission M-12",["Workplace IT may refresh antivirus recognition data on LT-204.","Job H-19 starts at 09:02. Verify the device’s own check-in."],
bench(["Request refresh","Collect device receipt"],["H-19 queued · last reported data age still 6 days","09:03 · LT-204 received data set R81 · data age 0 days · engine running"],[0,1]),"Request the job first, then collect the receipt from LT-204.","Recognition data is current on LT-204. You verified the device’s result after queuing the update.","Queue update | Deliver data set | Device confirms R81"),
t("Measure a monitoring gap","A heartbeat is a short ‘I am here’ message. If a sensor stops checking in, its console may show old information. A gap alone cannot tell you what happened on the device.","A delivery tracker that last checked in yesterday cannot tell you where the van is now.","Enter the number of minutes between the two EDR heartbeats. EDR means Endpoint Detection and Response.","Sensor check-in history",["Last heartbeat before temporary sleep: 08:50","First heartbeat after wake: 09:02 · both times on the same clock"],
number("Gap between check-ins","12","minutes"),"Count from 08:50 to 09:00 and add the minutes up to 09:02.","The observed gap lasted 12 minutes. The sensor checked in again; the gap alone would not prove tampering.","08:50 heartbeat | Check-in gap | 09:02 heartbeat")
]},
{app:"Quarantine vault",icon:"vault",name:"Read the antivirus receipt",color:"#ffbd96",summary:"Follow one attachment from detection to a verified protective action.",tasks:[
t(
"Find the completed action",
"Antivirus can recognise known file characteristics or flag suspicious behaviour. Detection is the recognition step. The action result tells you whether the protective step succeeded.",
"A guard calling out a suspicious parcel is different from the parcel arriving in a locked store.",
"Open the alert records. Pin the receipt that verifies a successful quarantine, then file the result.",
"File alert AV-31 · agenda-31 attachment",
[
  "All three entries refer to item A31 on LT-204.",
  "Quarantine stores the file in a restricted area so ordinary apps cannot open it."
],
{
  "kind": "inspect",
  "items": [
    [
      "Recognition event",
      "09:10:01",
      "Item A31 matched the recognition rules. Action and execution results are in separate records."
    ],
    [
      "Action request",
      "09:10:02",
      "Case AV-31 requested a vault move. Status: pending."
    ],
    [
      "Vault journal",
      "09:10:03",
      "Receipt Q-31 · item A31 stored in restricted vault · move successful."
    ]
  ],
  "key": 2,
  "inspect": [],
  "label": "Pin this evidence"
},
"Find a final result from the vault after the request.",
"Q-31 verifies successful quarantine of this item. The alert headline alone could not verify the move.",
"Recognise item A31 | Request quarantine | Vault seals Q-31"),
t("Separate blocking from cleanup","A file can be quarantined before it runs or after a program has already started. Use the event order and the execution field to distinguish those outcomes.","Finding a file in the vault at noon does not tell you whether it ran at 11:59.","Fill in the summary for A31 using both fields in its receipt.","AV-31 · enforcement detail",["Execution request intercepted before start · execution result: prevented","Vault action: successful · no process started for this request"],
form([["Execution outcome",["Prevented before process start","Started before detection","Unknown from these fields"],0],["File handling",["Still pending","Restored to Downloads","Quarantined successfully"],2]]),"Read the execution outcome and vault outcome independently.","For A31, the recorded request was blocked before execution and the file was quarantined.","Open request | Execution blocked | Item retained"),
t("Recognise a different outcome","Later cleanup can remove a file while leaving questions about earlier activity. Check the original process start time before closing an alert.","Taking a faulty tool away after use does not tell you what it touched earlier.","Compare this archive example with A31. Choose the next action supported by the archive record.","Training archive AV-08 · separate device",["08:14:00 · process started · item B08","08:14:07 · detection · 08:14:09 · quarantine successful"],
row(["Close as prevented before execution","Review process activity between start and containment","Restore B08 to see what it does"],1),"The process start is earlier than the detection and vault receipt.","B08 had already started. Its earlier activity warrants review even though the later vault action succeeded.","Process starts | Detection arrives | Review earlier activity")
]},
{app:"Process explorer",icon:"tree",name:"Follow the process trail",color:"#cab8ff",summary:"Use the device’s own records to establish what ran and what remains unknown.",tasks:[
t(
"Find the parent program",
"EDR records activity such as program starts, file changes and connections. A process is a running instance of a program. Its parent is the process that launched it. A process ID (PID) identifies an instance at that time.",
"If a print app starts a preview helper, the print app is the parent and the helper is the child.",
"Inspect Preview Helper to read its parent PID. Open the matching parent process and attach it to E-42.",
"E-42 · 09:32 · LT-204",
[
  "New document D42 · separate from the quarantined A31 item.",
  "Select a process below to read its parent PID and observation."
],
{
  "kind": "inspect",
  "items": [
    [
      "Desktop",
      "PID 80",
      "Desktop session · parent: sign-in service · started 08:45."
    ],
    [
      "Document Viewer",
      "PID 410",
      "Parent PID 80 · document D42 opened · child process PID 612 created at 09:32:01."
    ],
    [
      "Preview Helper",
      "PID 612",
      "Parent PID 410 · new process at 09:32:01 · same user session as Document Viewer."
    ],
    [
      "MeetRoom",
      "PID 520",
      "Parent PID 80 · scheduled call client · no child matching 612 in the supplied record."
    ]
  ],
  "key": 1,
  "inspect": [
    2
  ],
  "label": "Attach selected parent"
},
"Read the parent PID on the row for 612. Match it to a process name.",
"Document Viewer launched Preview Helper. The relationship connects two process instances without establishing intent.",
"Desktop PID 80 | Viewer PID 410 | Helper PID 612"),
t("Rebuild the activity sequence","Ordering records helps a second analyst see what a program did. Follow the case and process ID across the observations before drawing a conclusion.","A connection from MeetRoom at the same second would belong to a different process if its PID differed.","Click the three E-42 events from earliest to latest. The numbers on the tiles show your order.","EDR timeline · device clock",["09:32:01 · helper started · PID 612","09:32:04 · startup setting changed · PID 612","09:32:07 · connection observed · PID 612"],
sequence(["Connection observed","Helper started","Startup setting changed"],[1,2,0]),"Start with the creation of PID 612 and compare the seconds on the device clock.","The helper started, changed a startup setting, then connected. All three observations reference PID 612.","Helper starts | Setting changed | Connection observed"),
t("Pin the supported observations","A network event can name the process, time and destination. A record that only counts bytes cannot identify the content sent. Human review is needed before escalating the interpretation.","A postal receipt can confirm the parcel went out without listing everything inside.","Pin two confirmed facts for the incident lead.","E-42 · evidence extract",["09:32:04 settings audit: writer PID 612; startup entry changed","09:32:07 connection: PID 612; destination relay.example; content capture unavailable"],
pair(["A customer file was definitely sent","PID 612 changed a startup setting","PID 612 connected to relay.example"],[1,2]),"Pick statements you could underline in the original fields.","The startup change and connection are confirmed. The content and purpose of the transfer remain unknown.","Read settings event | Read connection event | Separate facts from guesses")
]},
{app:"Response desk",icon:"network",name:"Contain with permission",color:"#8fdfdf",summary:"Choose an authorised response and check which connections isolation affects.",tasks:[
t("Request a scoped decision","Isolation restricts a device’s normal network communication. It may interrupt calls and customer work. Your technician role may gather evidence and recommend isolation; this company’s incident lead approves it.","A building evacuation changes everyone’s work. The designated incident owner decides when to do it.","Choose the request that matches your authority and E-42’s scope.","Response playbook · stage one",["Technician: preserve timeline, notify incident lead, record impact","Incident lead: authorise device isolation · customer call currently active"],
row(["Immediately isolate the whole support team","Delete all E-42 records after reading them","Send E-42 and the call impact to the incident lead for a decision"],2),"Find the person with authority and name the single affected device.","The lead received LT-204’s timeline, the unknowns and the expected impact on Alex’s call.","Preserve records | Notify the lead | Decision requested"),
t("Test the isolation boundary","The lead has approved isolation of LT-204. In this company’s configuration the EDR management channel stays available while normal work connections are blocked. Confirm both routes after applying the decision.","An emergency phone line can stay available after a room closes to normal traffic.","Apply the approved isolation, then test each route in the simulated console.","Approval IR-42 · 09:35",["Authorised device: LT-204 only · Alex informed · call moved to a colleague","Expected: Customer Desk blocked; EDR management check-in available"],
bench(["Apply IR-42 to LT-204","Test Customer Desk route","Test EDR management route"],["Policy applied to LT-204 · route checks pending","Customer Desk probe blocked · normal traffic restricted","EDR management check-in received · investigation channel available"],[0,1,2]),"Apply the decision first. Read both test results before filing the step.","LT-204’s normal work route is blocked and its investigation channel is available under IR-42.","Approved policy applied | Work route blocked | EDR still checks in"),
t("Return the device to its owner","Restoring normal access is another authorised change. Check the recovery evidence and release approval as well as the original isolation ticket.","An approval to close a room is different from the inspection that authorises it to reopen.","Select both release prerequisites in the incident file.","Recovery file · 10:15",["Responder: evidence preserved; device restored from approved clean image; checks passed","Incident lead: REL-42 approved normal access for LT-204 · original IR-42 covered isolation"],
pair(["Original isolation approval IR-42","Responder’s completed recovery checks","Lead’s release approval REL-42"],[1,2]),"Find the recovery result and the explicit permission to reconnect.","REL-42 and the verified recovery support reconnection. The case handover records normal service restored.","Recovery checks pass | Release approved | Work route restored")
]},
{app:"Baseline studio",icon:"sliders",name:"Harden without breaking work",color:"#f9ce79",summary:"Compare actual settings with the job profile and check dependencies before changes.",tasks:[
t("Compare the restored configuration","Hardening reduces unnecessary exposure. A baseline gives the approved values; the live configuration shows the actual values. After a restore, compare both before making changes.","If the baseline requires the firewall on and it is already on, that setting already matches.","Pin the two live settings that differ from Alex’s approved baseline.","Configuration comparison · 10:20",["Approved: standard user; Remote Desktop off; firewall on","Actual: local administrator; Remote Desktop on; firewall on"],
pair(["Alex has local administrator rights","Firewall is on","Remote Desktop is on"],[0,2]),"Read each pair of expected and actual values.","You identified unnecessary privileges and an extra remote access service. The firewall already matches policy.","Load baseline | Compare live settings | Mark two differences"),
t(
"Check what depends on a service",
"A background service can be important even if its name is unfamiliar. Check the recorded dependencies and approval. Remote Desktop and the approved assisted-support tool are distinct here.",
"Changing a printer service can stop a billing app that depends on it.",
"Open the dependency card. Adjust the proposed settings, run the support test and apply the approved configuration.",
"Change CH-26 · LT-204",
[
  "Authority CH-26 covers disabling unused Remote Desktop only.",
  "Required outcome: Remote Desktop off; attended support and firewall stay on."
],
{
  "kind": "policy",
  "labels": [
    "Remote Desktop",
    "Assist Bridge",
    "Firewall"
  ],
  "expected": [
    false,
    true,
    true
  ],
  "source": "Remote Desktop has no approved dependency. The Workplace IT attended-support tool needs Assist Bridge. The device baseline requires the firewall."
},
"Check the dependency card, apply CH-26, then test the support path.",
"Remote Desktop is disabled. The authorised support path still works after the change.",
"Inspect dependency | Disable unused service | Test support path"),
t("Set the least privilege Alex needs","Administrator rights allow broad changes to a device. A standard account is sufficient for Alex’s daily work. When maintenance needs elevated rights, Workplace IT uses its separate approved process.","A visitor badge can open the rooms a visitor needs without opening the building’s plant room.","Set Alex’s role and the maintenance route for CH-27.","Access approval CH-27",["Alex needs email, meetings and Customer Desk; standard user profile verified","Elevated installs: managed Workplace IT process; approval covers this role change"],
form([["Alex’s daily role",["Local administrator","Standard user","Shared maintenance account"],1],["Elevated installation route",["Give every user admin rights","Turn off protection","Workplace IT approved process"],2]]),"Match each type of work to the role authorised to perform it.","The daily account is standard and the maintenance route remains available. Both baseline deviations have been addressed.","Compare required rights | Apply standard role | Confirm maintenance route")
]},
{app:"Update planner",icon:"calendar",name:"Plan the right patch",color:"#b8dd91",summary:"Find a software weakness in context and plan an approved change.",tasks:[
t("Find the affected application","A patch updates software to correct a problem. Applications and the operating system have separate versions. A supplied maintenance notice must match the installed product before it becomes a device task.","A current operating system can still run an outdated browser.","Select the installed item covered by this fictional security update notice.","Advisory DV-12 · LT-204 inventory",["Dayview Browser 4.1 needs the approved security fix in 4.2.","Inventory: DayOS 12.6 current; Dayview Browser 4.1; MeetRoom 7.0 current"],
row(["DayOS 12.6","MeetRoom 7.0","Dayview Browser 4.1"],2),"Match the product as well as the version in the advisory.","DV-12 applies to the browser on LT-204. The OS patch level does not resolve this application finding.","Read advisory | Match installed build | Open browser update"),
t("Choose the maintenance window","A maintenance window is an approved time for a change. A restart can interrupt calls or unsaved work, so check the business calendar and consent before scheduling it.","Sending a browser update in the middle of a customer call could close the call window.","Book the approved window and the person responsible for the change.","Calendar and change CH-40",["Customer call 10:30–11:15 · Alex can save work from 11:15","Approved LT-204 window 11:30–11:50 · change owner Workplace IT"],
form([["Window",["10:40–11:00","11:30–11:50","Immediately while Alex is presenting"],1],["Change owner",["Workplace IT","The customer","Visitor Services"],0]]),"Use the approved time, not merely the next quiet gap.","Workplace IT owns the 11:30 change, after the call and the save-work opportunity.","Read calendar | Reserve approved slot | Notify Alex"),
t("Prepare a way back","A recovery plan describes what to do if a patch breaks essential work. Decide what to test, who decides on rollback and how to recover before deploying.","Keeping a known-good managed package helps only if someone can restore it under the agreed procedure.","Pin the two preparations CH-40 requires before deployment.","Change checklist CH-40",["Pilot must pass the Customer Desk sign-in and save test.","Keep recovery package and tested restore procedure; Workplace IT owns rollback."],
pair(["A successful pilot workflow test","A tested recovery procedure with an owner","A promise to fix any failure later"],[0,1]),"Find a pre-deployment test and an owned recovery path.","Your plan includes a real workflow check and an authorised recovery route.","Test plan ready | Recovery package ready | Owner assigned")
]},
{app:"Pilot bench",icon:"pilot",name:"Run the pilot",color:"#f7aeca",summary:"Try the update on a test device and let a failed workflow stop the rollout.",tasks:[
t("Choose a representative test device","A pilot applies the change to a small approved test device or group. It is useful when that device resembles the one that will receive the change.","Testing a browser on a server without Customer Desk tells you little about Alex’s daily workflow.","Select the approved pilot that mirrors Alex’s required applications.","Pilot inventory · CH-40",["Alex uses DayOS 12.6 with Customer Desk and MeetRoom.","Pilot LAB-04 is approved for this trial. LT-204 is the later production target."],
row(["LAB-04 · DayOS 12.6 · Customer Desk + MeetRoom","SRV-01 · server OS · print queue","LT-204 · Alex is using it for a call"],0),"Look for matching tools and explicit pilot permission.","LAB-04 is representative and approved. The test can run without disrupting Alex.","Choose pilot | Compare profile | Reserve LAB-04"),
t("Catch the failed pilot","A successful installation is only one checkpoint. The application may open while a vital operation fails. A failed required test holds the production rollout.","A form that opens but cannot save still leaves a customer adviser unable to work.","Install the pilot package, sign in to the test customer account, and try saving a dummy record.","Pilot run P1 · fictional test data",["Test record: TRAIN-7 · approved pilot browser 4.2","Pass criteria: valid sign-in AND successful save. Stop if a required test fails."],
bench(["Install on LAB-04","Test Customer Desk sign-in","Save TRAIN-7"],["Pilot browser 4.2 installed · production untouched","Test sign-in succeeded · save still unverified","Save failed · required connector incompatible · production rollout held"],[0,1,2]),"Run the real workflow through the save. Record the failure rather than hiding it.","The production rollout is on hold. Installation and sign-in passed, but the required save failed.","Pilot installs | Sign-in succeeds | Save fails · hold rollout"),
t("Read the retest before release","The application owner supplied a compatible connector and updated the recovery plan. Re-run the failed workflow on the pilot and check the new release approval before touching Alex’s laptop.","A ticket saying ‘fix sent’ needs a test result for the exact configuration that will ship.","Choose the two records that release the corrected package to CH-40.","Pilot run P2 · 11:18",["P2: browser 4.2 + approved connector C8; test sign-in and save both passed.","Release R-40: Workplace IT approves that exact bundle for LT-204 in its window."],
pair(["P1 installation succeeded","P2 successful save with connector C8","R-40 approval for the tested bundle"],[1,2]),"Use the matching configuration and the production approval together.","The corrected bundle passed the failed workflow and has a named release owner.","Connector corrected | P2 save passes | R-40 authorises release")
]},
{app:"Release verification",icon:"verify",name:"Verify and hand back",color:"#a5d9ff",summary:"Prove the running build, check Alex’s workflow and file the handover.",tasks:[
t("Distinguish installed from running","An installer can place a new version on disk while an open program continues running the old one. Read the running version before marking an update complete.","A new timetable in the office does not change the copy already open on a driver’s screen.","Choose the correct status using the two version fields on Alex’s device.","Deployment D-40 · 11:32 · LT-204",["Bundle delivered: browser 4.2 + C8 · installed version: 4.2","Current browser process: version 4.1 · restart required · Alex is saving work"],
row(["Verified complete because delivery succeeded","Remove the browser immediately","Installed; running process still needs an approved restart"],2),"Compare installed version to current process version.","D-40 stays open. The software on disk is current, while Alex’s open browser is still on 4.1.","Bundle arrives | Disk shows 4.2 | Process still runs 4.1"),
t("Verify the live state","The approved change is complete only when the intended state is running and the required work still succeeds. A browser restart is sufficient in this scenario; Alex has now confirmed their work is saved.","A real save in the approved test account proves more about the workflow than a green installer badge.","Restart the browser, read its running version, and test a dummy customer save on LT-204.","D-40 follow-up · 11:37",["Alex: work saved, browser restart agreed within CH-40.","Target: running browser 4.2 + C8; Customer Desk sign-in and test save must pass."],
bench(["Restart Alex’s browser","Read running build","Test sign-in and save"],["Browser restarted with Alex’s consent · OS continues running","Running version 4.2 · installed connector C8","Sign-in OK · dummy customer save OK · verification receipt VR-40"],[0,1,2]),"Verify the process after the restart, then verify the business workflow.","VR-40 confirms the running build and working customer save on the actual device.","Browser restarts | Runtime shows 4.2 | Customer save passes"),
t("Write the service handover","A handover should tell the next technician which device changed, what was verified, and where to find the evidence. Keep unresolved incident questions separate from a successful update.","A note such as ‘done’ cannot tell another person which test passed or what to monitor.","Choose the verification receipt and incident owner, then write one sentence about what was verified for Alex.","Final desk record · 11:42",["VR-40: LT-204 running browser 4.2; Customer Desk test save passed.","E-42 incident lead retains the investigation record. The connection log did not reveal transferred content."],
form([["Patch completion evidence",["Installer delivery only","VR-40 running build and workflow test","An old lab pilot result"],1],["Owner of remaining E-42 questions",["Incident lead","Customer","Printer operator"],0]]),"Look for the receipt from LT-204 and the owner assigned to incident uncertainty.","Handover filed. The patch is verified and the incident lead retains the separate evidence question.","Confirm final state | Keep unknowns visible | Hand back to Alex")
]}
];

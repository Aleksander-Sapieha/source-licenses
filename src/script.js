function generate_license() {
    const by = document.getElementById('by').checked;
    const cu = document.getElementById('cu').checked;
    const mod = document.getElementById('mod').checked;
    const sa = document.getElementById('sa').checked;
    const dist = document.getElementById('dist').checked;
    const prv = document.getElementById('prv').checked;
    const time = document.getElementById('time').value;
    const geo = document.getElementById('geo').value;
    const plt = document.getElementById('plt').checked;

    // Dynamic license name
    let licenseName = "SL License";
    let tags = [];
    if(by) tags.push("BY");
    if(!cu) tags.push("NC"); // Non-Commercial
    if(!dist) tags.push("NDIS")
    if(mod) {
        if(sa) tags.push("SA");
    } else {
        tags.push("ND"); // No Derivatives
    }
    if(prv) tags.push("PRV");
    if(plt) tags.push("PLT");
    if(geo) tags.push("GEO");
    if(time) tags.push("TIM")
    if(tags.length > 0) licenseName += " - " + tags.join("-");
    document.getElementById('licenseName').textContent = licenseName;

     // Human-readable
    let licenseText = `${licenseName}\n\nPermission is hereby granted to any person obtaining a copy of this work (the "Work") to use, copy, distribute, and modify the Work subject to the following conditions:\n\n`;
    if(by) licenseText += " Attribution: Proper credit must be given as specified.\n";
    if(!cu) licenseText += " Commercial Use: The Work may not be used for commercial purposes.\n";
    if(!mod) licenseText += " Modification: Derivatives are not permitted.\n";
    if(mod && sa) licenseText += " Modification + Share-Alike: Any derivatives must be licensed under the same terms.\n";
    if(!dist) licenseText += " Distribution: Redistribution of the Work or derivatives is prohibited.\n";
    if(prv) licenseText += " Private Use: The Work may only be used privately and not publicly shared.\n";
    if(plt) licenseText += " Political Use: The Work may not be used in political campaigns or for political purposes.\n";
    if(time) licenseText += ` Time-Limited Use: This license expires on ${time}.\n`;
    if(geo) licenseText += ` Geographic Restriction: The Work may only be used in the following regions: ${geo}.\n`;
    licenseText += "\nDISCLAIMER: The Work is provided \"as is\", without warranty of any kind. The licensor is not liable for any damages arising from use of the Work.";

    document.getElementById('licenseOutput').textContent = licenseText;

    // Machine-readable JSON
    const licenseJSON = {
        license: licenseName,
        permissions: {
        attribution: by,
        commercialUse: cu,
        modification: mod,
        shareAlike: sa,
         distribution: dist,
        privateUse: prv,
        timeLimit: time || null,
        geoRestriction: geo ? geo.split(',').map(s => s.trim()) : []
        },
    };

    document.getElementById('jsonOutput').textContent = JSON.stringify(licenseJSON, null, 2);
}

// Copy to clipboard
function copy_text(id) {
    const text = document.getElementById(id).textContent;
    navigator.clipboard.writeText(text).then(() => alert("Copied to clipboard!"));
}

// Download as file
function download_text(id, filename) {
    const text = document.getElementById(id).textContent;
    const blob = new Blob([text], {type: "text/plain"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
}

// Initialize on load
generate_license();
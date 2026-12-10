const formatDate = (iso)=>{
    if(!iso) return "";
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('es-HN', { day:'2-digit', month:'short', year:'numeric' });
}

const Folder = (
    {
        folderName,
        amountOfPrompts,
        lastModified
    }
)=>{
    return (
        <div className="folder">
            <div>{folderName}</div>
            <div>{amountOfPrompts}</div>
            <div>{formatDate(lastModified)}</div>
        </div>
    );
}

export default Folder;

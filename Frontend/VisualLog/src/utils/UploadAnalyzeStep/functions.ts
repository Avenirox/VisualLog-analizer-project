
//format file size for analyze component
export function formatFileSize(rawSize: number) {
    if (rawSize < 1024) {
        return
    }
    else if (rawSize < 1024 ** 2) {
        return `${(rawSize / 1024).toFixed(2)} KB`//kilobytes
    }
    else if (rawSize < 1024 ** 3) {
        return `${(rawSize / 1024 ** 2).toFixed(2)} MB`//megabytes
    }
    else if (rawSize < 1024 ** 4) {
        return `${(rawSize / 1024 ** 3).toFixed(2)} GB`//gigabytes
    }
    else {
        return `${(rawSize / 1024 ** 4).toFixed(2)} TB`//terabytes
    }
}
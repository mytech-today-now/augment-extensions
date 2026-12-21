function text = temporary_text_file()
%TEMPORARY_TEXT_FILE Write, read, close, and remove one temporary text file.
temporaryPath = tempname;
[fileId, message] = fopen(temporaryPath, 'w+');
if fileId == -1
    error('matlabStandards:temporaryFile:OpenFailed', ...
        'Could not create a temporary file: %s', message);
end

cleanup = onCleanup(@() closeAndDelete(fileId, temporaryPath));
fprintf(fileId, 'sample=42\n');
frewind(fileId);
text = fgetl(fileId);
if ~ischar(text)
    error('matlabStandards:temporaryFile:ReadFailed', ...
        'Could not read the temporary text line.');
end
end

function closeAndDelete(fileId, filePath)
fclose(fileId);
if exist(filePath, 'file') == 2
    delete(filePath);
end
end

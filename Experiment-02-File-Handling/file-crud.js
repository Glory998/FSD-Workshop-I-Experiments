const fs = require('fs/promises');

async function fileOperations() {
    const fileName = 'notes.txt';

    try {
        // Create a file
        await fs.writeFile(fileName, 'FSD Workshop-I');
        console.log('File created.');

        // Read the filea
        let data = await fs.readFile(fileName, 'utf8');
        console.log('Original content:');
        console.log(data);

        // Append data
        await fs.appendFile(fileName, '\nLearning Node.js file system module.');

        // Read updated content
        data = await fs.readFile(fileName, 'utf8');
        console.log('\nUpdated content:');
        console.log(data);

        // Delete the file
        await fs.unlink(fileName);
        console.log('\nFile deleted.');

    } catch (error) {
        console.log('Error:', error.message);
    }
}

fileOperations();
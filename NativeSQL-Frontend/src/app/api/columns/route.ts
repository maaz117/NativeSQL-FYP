import { NextResponse } from 'next/server';
import { Parser } from 'node-sql-parser';
import { preprocessSQL } from '@/utils/preprocessSQL';

export async function POST(req: Request) {
  const formData = await req.formData();
  const files = formData.getAll('files[]'); // Retrieve all files with the name 'files[]'

  if (!files || files.length === 0) {
    return NextResponse.json({ error: 'No files uploaded' }, { status: 400 });
  }

  const tables: { tableName: string; columns: string[] }[] = [];

  try {
    for (const file of files) {
      if (!(file instanceof Blob)) {
        return NextResponse.json({ error: 'Invalid file format' }, { status: 400 });
      }

      // Read the file content directly from the uploaded file buffer
      const buffer = Buffer.from(await file.arrayBuffer());
      let fileContent = buffer.toString('utf-8');

      // Preprocess the SQL content to remove comments and commands
      fileContent = preprocessSQL(fileContent);

      // Extract the CREATE TABLE statements
      const createTableStatements = fileContent.match(/CREATE\s+TABLE\s+[\s\S]+?;/gi);

      if (!createTableStatements) {
        return NextResponse.json({ error: 'No CREATE TABLE statements found' }, { status: 400 });
      }

      const parser = new Parser();

      // Loop through each CREATE TABLE statement and parse it
      createTableStatements.forEach(statement => {
        try {
          const ast = parser.astify(statement);

          // Ensure the AST is an array (can be a single object if only one statement)
          const statements = Array.isArray(ast) ? ast : [ast];

          // Loop through the AST nodes to find 'create' statements
          statements.forEach(stmt => {
            if (stmt.type === 'create' && stmt.keyword === 'table' && stmt.table) {
              const tableName = stmt.table[0].table;
              const columns = stmt.create_definitions!
                .filter((def: any) => def.resource === 'column')
                .map((def: any) => def.column.column);

              tables.push({ tableName, columns });
            }
          });
        } catch (err) {
          console.error('Error parsing statement:', statement, err);
        }
      });
    }

    // Send the table names and column names as a response
    return NextResponse.json({ tables }, { status: 200 });
  } catch (error) {
    console.error('Error processing file:', error);
    return NextResponse.json({ error: 'Error processing file' }, { status: 500 });
  }
}

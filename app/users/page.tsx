import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

function createData(
    name: string,
    calories: number,
    fat: number,
    carbs: number,
    protein: number,
) {
    return { name, calories, fat, carbs, protein };
}

const rows = [
    createData('John Jones', 159, 6.0, 24, 4.0),
    createData('Kyle Rayner', 237, 9.0, 37, 4.3),
    createData('Hal Jordan', 262, 16.0, 24, 6.0),
    createData('Guy Gardner', 305, 3.7, 67, 4.3),
    createData('Alan Scott', 356, 16.0, 49, 3.9),
];

const Page: React.FC = () => {
    return (
        <html>
            <body>
                <div>
                    <Typography variant="h3" component="h3">
                        Users
                    </Typography>
                    <TableContainer component={Paper}>
                        <Table sx={{ minWidth: 650 }} aria-label="simple table">
                            <TableHead>
                            <TableRow>
                                <TableCell>User</TableCell>
                                <TableCell align="right">Roles</TableCell>
                                <TableCell align="right">Date of Birth</TableCell>
                                <TableCell align="right">Total Reservations</TableCell>
                                <TableCell align="right">Protein&nbsp;(g)</TableCell>
                            </TableRow>
                            </TableHead>
                            <TableBody>
                            {rows.map((row) => (
                                <TableRow
                                key={row.name}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                <TableCell component="th" scope="row">
                                    {row.name}
                                </TableCell>
                                <TableCell align="right">{row.calories}</TableCell>
                                <TableCell align="right">{row.fat}</TableCell>
                                <TableCell align="right">{row.carbs}</TableCell>
                                <TableCell align="right">{row.protein}</TableCell>
                                </TableRow>
                            ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </body>
        </html>
    );
};

export default Page;


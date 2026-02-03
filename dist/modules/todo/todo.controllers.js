import prisma from "../../config/index.js";
const addnewData = async (req, res) => {
    try {
        const { name, age } = req.body;
        const user = await prisma.user.create({
            data: {
                name: "Bekmyrza",
                age: 12,
            },
        });
        res.status(200).json({
            success: true,
            user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `error in addnewData:${error} `,
        });
    }
};
const getAllData = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = Number(id);
        const user = await prisma.user.findUnique({ where: { id: userId } });
        res.status(200).json({
            success: true,
            user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `error in getAllData:${error} `,
        });
    }
};
// const upDateData = async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { name, age } = req.body;
//     const index = 
//     res.status(200).json({
//       success: true,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: `error in upDateData:${error} `,
//     });
//   }
// };
export default { addnewData, getAllData };
//# sourceMappingURL=todo.controllers.js.map
import { z } from "zod";
import { FormMother } from "@/components/forms/FormMother";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Example Schema
const UserProfileSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters"),
    age: z.number().min(18, "Must be at least 18"),
    email: z.email("Invalid email address"),
    role: z.enum(["admin", "user", "guest"]),
    notifications: z.boolean().default(false),
    bio: z.string().optional(),
    avatar: z.any().describe("file").optional(),
});

export default function FormPage() {
    const handleSubmit = (data: z.infer<typeof UserProfileSchema>) => {
        console.log("Form Data:", data);
        alert(JSON.stringify(data, null, 2));
    };

    return (
        <div className="container mx-auto py-10">
            <Card className="max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle>Dynamic Form Example</CardTitle>
                    <CardDescription>
                        This form is dynamically generated from a Zod schema using FormMother.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <FormMother
                        schema={UserProfileSchema}
                        onSubmit={handleSubmit}
                        defaultValues={{
                            role: "user",
                            notifications: true
                        }}
                    />
                </CardContent>
            </Card>
            <div className="max-w-xl mx-auto mt-8">
                <h3 className="text-lg font-semibold mb-2">Schema Code:</h3>
                <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    {`const UserProfileSchema = z.object({
  username: z.string().min(3),
  age: z.number().min(18),
  email: z.string().email(),
  role: z.enum(["admin", "user", "guest"]),
  notifications: z.boolean(),
  bio: z.string().optional(),
});`}
                </pre>
            </div>
        </div>
    );
}

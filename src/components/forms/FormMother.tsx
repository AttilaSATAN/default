import { useForm, type DefaultValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldError,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";

interface FormMotherProps<T extends z.ZodType<any, any>> {
    schema: T;
    defaultValues?: DefaultValues<z.infer<T>>;
    onSubmit: (data: z.infer<T>) => void;
    className?: string; // Allow custom styling for the form container
}

export function FormMother<T extends z.ZodObject<any>>({
    schema,
    defaultValues,
    onSubmit,
    className,
}: FormMotherProps<T>) {
    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<z.infer<T>>({
        resolver: zodResolver(schema),
        defaultValues,
    });

    const shape = schema.shape;

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={`space-y-6 ${className || ''}`}>
            <FieldGroup>
                {Object.keys(shape).map((key) => {
                    let fieldSchema = shape[key];
                    let description = fieldSchema.description;
                    console.log(`Key: ${key}, Description: ${description}`, fieldSchema);

                    // Unwrap ZodOptional / ZodNullable to get inner description if not present on wrapper
                    let current = fieldSchema._def;
                    while ((current.typeName === "ZodOptional" || current.typeName === "ZodNullable" || current.type === "optional" || current.type === "nullable") && !description) {
                        const inner = current.innerType;
                        if (inner) {
                            if (inner.description) {
                                description = inner.description;
                            }
                            current = inner._def;
                            // We also update fieldSchema reference for isType checks if needed, but for now we just want description
                        } else {
                            break;
                        }
                    }

                    const error = errors[key as keyof typeof errors]; // Type assertion for error access
                    const label = key.charAt(0).toUpperCase() + key.slice(1); // Basic label capitalization

                    let fieldComponent = null;

                    // Helper to check Zod type
                    const isType = (typeName: string, zod4Type?: string) => {
                        const def = fieldSchema._def as any;
                        const currentType = def.typeName || def.type;
                        if (currentType === typeName || (zod4Type && currentType === zod4Type)) return true;

                        if (def.innerType) {
                            const innerDef = def.innerType._def as any;
                            const innerType = innerDef.typeName || innerDef.type;
                            if (innerType === typeName || (zod4Type && innerType === zod4Type)) return true;
                        }
                        return false;
                    }

                    if (isType("ZodBoolean", "boolean")) {
                        const value = watch(key);
                        fieldComponent = (
                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id={key}
                                    checked={value}
                                    onCheckedChange={(checked) => setValue(key, checked)}
                                />
                                <Label htmlFor={key} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                    {label}
                                </Label>
                            </div>
                        )
                    } else if (isType("ZodEnum", "enum") || isType("ZodNativeEnum", "nativeEnum")) {
                        // Handle Enums with Select or Radio. Let's default to Select for now.
                        console.log(fieldSchema);
                        const options = fieldSchema.options;
                        fieldComponent = (
                            <div className="flex flex-col gap-2">
                                <Label htmlFor={key}>{label}</Label>
                                <Select onValueChange={(val) => setValue(key, val)} defaultValue={defaultValues?.[key]}>
                                    <SelectTrigger>
                                        <SelectValue placeholder={`Select ${label}`} />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup if={options.length > 0}>
                                            {options.map((opt: string) => (
                                                <SelectItem key={opt} value={opt}>
                                                    {opt}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                        )
                    } else if (description === "file") {
                        fieldComponent = (
                            <div className="flex flex-col gap-2">
                                <Label htmlFor={key}>{label}</Label>
                                <Input
                                    id={key}
                                    type="file"
                                    {...register(key)}
                                    placeholder={label}
                                />
                            </div>
                        )
                    } else if (isType("ZodNumber", "number")) {
                        fieldComponent = (
                            <div className="flex flex-col gap-2">
                                <Label htmlFor={key}>{label}</Label>
                                <Input
                                    id={key}
                                    type="number"
                                    {...register(key, { valueAsNumber: true })}
                                    placeholder={label}
                                />
                            </div>
                        )
                    }
                    // Default to text input for String and others
                    else {
                        fieldComponent = (
                            <div className="flex flex-col gap-2">
                                <Label htmlFor={key}>{label}</Label>
                                <Input
                                    id={key}
                                    {...register(key)}
                                    placeholder={label}
                                />
                            </div>
                        )
                    }


                    return (
                        <Field key={key}>
                            {/* Note: Label is handled inside fieldComponent for specific layouts like Checkbox */}
                            {/* If we strictly followed Field structure, we might standardise it more, but simple mapping is okay for "Mother" concept */}
                            {fieldComponent}
                            {error && <FieldError>{error.message?.toString()}</FieldError>}
                        </Field>
                    );
                })}
            </FieldGroup>
            <Button type="submit">Submit</Button>
        </form>
    );
}

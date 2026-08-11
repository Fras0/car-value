import { CallHandler, ExecutionContext, NestInterceptor, UseInterceptors } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { Observable, map } from "rxjs";

// (any class) type
interface ClassConstructor {
    new(...args: any[]): {}
}

export function Serialize(dto: ClassConstructor) { // Only accept classes
    return UseInterceptors(new SerializeInterceptor(dto))
}

export class SerializeInterceptor implements NestInterceptor {
    constructor(private dto: any) { }

    intercept(context: ExecutionContext, handler: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        // Run something before a request is handled
        // by the request handler
        // console.log('Im running before the handler', context)

        return handler.handle().pipe(
            map((data: any) => {
                return plainToClass(this.dto, data,
                    { excludeExtraneousValues: true }
                )
            })
        )
    }

}
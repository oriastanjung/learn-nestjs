import { Injectable } from "@nestjs/common";
import { Logger } from "nestjs-pino";
import { type AuthUser } from "../types/user.js";
import { InjectDrizzle } from "@nestjs/drizzle";
import { type TransactionDatabase } from "@/lib/drizzle-orm/database.js";


@Injectable()
export class UserRepository {
    constructor(private readonly logger: Logger, @InjectDrizzle() private readonly txHost: TransactionDatabase) { }

    // methods 
    // one way to create users always using this method
    async create({}): Promise<AuthUser> {
        
    }
    
    // find by id
    
    // find by email
    
    // find credentials
    
    // update password hash
    
}
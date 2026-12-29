import { Processor, WorkerHost, OnWorkerEvent } from "@nestjs/bullmq";
import { EMAIL_QUEUE } from "./email.constants.js";
import { EmailService } from "./email.service.js";
import { Job } from "bullmq";

interface UserCreatedJob {
    id: string;
    name: string;
    email: string;
};

@Processor(EMAIL_QUEUE, { limiter: { max: 2, duration: 1000 } })
export class EmailProcessor extends WorkerHost {

    constructor(private readonly emailService: EmailService) {

        super();

    };

    async process(job: Job<UserCreatedJob>) {

        console.log({
            message: "Email Job Started",
            jobId: job.id,
            attempt: job.attemptsMade + 1,
            user: job.data
        });

        return this.emailService.sendUserCreatedEmail(job.data);

    };

    @OnWorkerEvent("completed")
    onCompleted(job: Job, result: { id: string }) {

        console.log({ message: "Email Sent To Admin", jobId: job.id, resendId: result?.id });

    };

    @OnWorkerEvent("failed")
    onFailed(job: Job | undefined, error: Error) {

        console.error({ message: "Email Job Failed", jobId: job?.id, error: error.message });

    };

};